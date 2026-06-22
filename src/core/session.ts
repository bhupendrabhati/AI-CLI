import { Session, Message } from '../types';
import { v4 as uuidv4 } from 'uuid';
import fs from 'fs-extra';
import path from 'path';
import os from 'os';
import logger from '../utils/logger';

const SESSIONS_DIR = path.join(os.homedir(), '.bhupendra', 'sessions');

export class SessionManager {
  private currentSession: Session | null = null;
  private sessionsDir: string;

  constructor() {
    this.sessionsDir = SESSIONS_DIR;
    this.ensureSessionsDir();
  }

  private async ensureSessionsDir(): Promise<void> {
    await fs.ensureDir(this.sessionsDir);
  }

  createSession(name?: string): Session {
    const session: Session = {
      id: uuidv4(),
      name: name || `Session-${new Date().toISOString().slice(0, 10)}`,
      messages: [],
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    this.currentSession = session;
    this.saveSession(session).catch(err => 
      logger.error('Failed to save new session:', err)
    );
    
    return session;
  }

  async saveSession(session: Session): Promise<void> {
    try {
      const filePath = path.join(this.sessionsDir, `${session.id}.json`);
      await fs.writeJson(filePath, session, { spaces: 2 });
    } catch (error) {
      logger.error('Failed to save session:', error);
      throw error;
    }
  }

  async loadSession(sessionId: string): Promise<Session | null> {
    try {
      const filePath = path.join(this.sessionsDir, `${sessionId}.json`);
      if (await fs.pathExists(filePath)) {
        const session = await fs.readJson(filePath);
        this.currentSession = session;
        return session;
      }
      return null;
    } catch (error) {
      logger.error('Failed to load session:', error);
      return null;
    }
  }

  async listSessions(): Promise<Session[]> {
    try {
      const files = await fs.readdir(this.sessionsDir);
      const sessions: Session[] = [];
      
      for (const file of files) {
        if (file.endsWith('.json')) {
          const filePath = path.join(this.sessionsDir, file);
          const session = await fs.readJson(filePath);
          sessions.push(session);
        }
      }
      
      return sessions.sort((a, b) => 
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
      );
    } catch (error) {
      logger.error('Failed to list sessions:', error);
      return [];
    }
  }

  async deleteSession(sessionId: string): Promise<boolean> {
    try {
      const filePath = path.join(this.sessionsDir, `${sessionId}.json`);
      if (await fs.pathExists(filePath)) {
        await fs.remove(filePath);
        if (this.currentSession?.id === sessionId) {
          this.currentSession = null;
        }
        return true;
      }
      return false;
    } catch (error) {
      logger.error('Failed to delete session:', error);
      return false;
    }
  }

  getCurrentSession(): Session | null {
    return this.currentSession;
  }

  addMessage(message: Message): void {
    if (!this.currentSession) {
      this.createSession();
    }
    
    this.currentSession!.messages.push({
      ...message,
      timestamp: new Date()
    });
    
    this.currentSession!.updatedAt = new Date();
    this.saveSession(this.currentSession!).catch(err =>
      logger.error('Failed to save session after adding message:', err)
    );
  }

  clearMessages(): void {
    if (this.currentSession) {
      this.currentSession.messages = [];
      this.currentSession.updatedAt = new Date();
      this.saveSession(this.currentSession).catch(err =>
        logger.error('Failed to save session after clearing messages:', err)
      );
    }
  }
}

export const sessionManager = new SessionManager();
