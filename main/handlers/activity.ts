import { ipcMain } from 'electron';
import { ActivityRepository } from '../repositories/activity';

export function registerActivityHandlers() {
  const repo = new ActivityRepository();
  ipcMain.handle('activities:list', (_event, types?) => repo.list(types));
}
