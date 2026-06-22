import fs from 'fs-extra';
import path from 'path';
import logger from '../utils/logger';

export interface FileContext {
  path: string;
  content: string;
  language: string;
}

export interface ProjectContext {
  rootPath: string;
  files: FileContext[];
  structure: string;
}

export class ContextManager {
  private currentProject: ProjectContext | null = null;

  async loadProject(projectPath: string): Promise<ProjectContext | null> {
    try {
      if (!await fs.pathExists(projectPath)) {
        logger.error(`Project path does not exist: ${projectPath}`);
        return null;
      }

      const structure = await this.getDirectoryStructure(projectPath);
      const files = await this.loadRelevantFiles(projectPath);

      this.currentProject = {
        rootPath: projectPath,
        files,
        structure
      };

      logger.info(`Loaded project: ${projectPath}`);
      return this.currentProject;
    } catch (error) {
      logger.error('Failed to load project:', error);
      return null;
    }
  }

  private async getDirectoryStructure(dirPath: string, prefix = ''): Promise<string> {
    let structure = '';
    
    try {
      const items = await fs.readdir(dirPath);
      
      for (const item of items) {
        if (item.startsWith('.') || item === 'node_modules') continue;
        
        const fullPath = path.join(dirPath, item);
        const stat = await fs.stat(fullPath);
        
        if (stat.isDirectory()) {
          structure += `${prefix}├── 📁 ${item}/\n`;
          structure += await this.getDirectoryStructure(fullPath, prefix + '│   ');
        } else {
          structure += `${prefix}├── 📄 ${item}\n`;
        }
      }
    } catch (error) {
      logger.error('Error reading directory:', error);
    }
    
    return structure;
  }

  private async loadRelevantFiles(projectPath: string): Promise<FileContext[]> {
    const files: FileContext[] = [];
    const codeExtensions = ['.ts', '.js', '.py', '.java', '.go', '.rs', '.cpp', '.c'];
    
    try {
      const allFiles = await this.getAllFiles(projectPath);
      
      for (const filePath of allFiles.slice(0, 50)) {
        const ext = path.extname(filePath);
        if (codeExtensions.includes(ext)) {
          try {
            const content = await fs.readFile(filePath, 'utf-8');
            files.push({
              path: path.relative(projectPath, filePath),
              content,
              language: ext.substring(1)
            });
          } catch (error) {
            logger.warn(`Could not read file: ${filePath}`);
          }
        }
      }
    } catch (error) {
      logger.error('Error loading files:', error);
    }
    
    return files;
  }

  private async getAllFiles(dirPath: string): Promise<string[]> {
    const files: string[] = [];
    
    try {
      const items = await fs.readdir(dirPath);
      
      for (const item of items) {
        if (item.startsWith('.') || item === 'node_modules') continue;
        
        const fullPath = path.join(dirPath, item);
        const stat = await fs.stat(fullPath);
        
        if (stat.isDirectory()) {
          const subFiles = await this.getAllFiles(fullPath);
          files.push(...subFiles);
        } else {
          files.push(fullPath);
        }
      }
    } catch (error) {
      logger.error('Error reading directory:', error);
    }
    
    return files;
  }

  getCurrentProject(): ProjectContext | null {
    return this.currentProject;
  }

  getFileContent(filePath: string): string | null {
    if (!this.currentProject) return null;
    
    const file = this.currentProject.files.find(f => f.path === filePath);
    return file?.content || null;
  }
}

export const contextManager = new ContextManager();
