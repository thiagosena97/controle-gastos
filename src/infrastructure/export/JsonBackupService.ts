import { File, Paths } from 'expo-file-system';
import { isAvailableAsync, shareAsync } from 'expo-sharing';
import { IJsonBackupService, BackupData } from '../../application/ports/out/IJsonBackupService';

export class JsonBackupService implements IJsonBackupService {
  async exportBackup(data: BackupData): Promise<string> {
    const jsonContent = JSON.stringify(data, null, 2);
    const file = new File(Paths.cache, `backup_${Date.now()}.json`);
    file.write(jsonContent);

    if (await isAvailableAsync()) {
      await shareAsync(file.uri, { mimeType: 'application/json', dialogTitle: 'Backup JSON' });
    }

    return file.uri;
  }

  async importBackup(filePath: string): Promise<BackupData> {
    const file = new File(filePath);
    const content = await file.text();
    const data = JSON.parse(content) as BackupData;

    if (!data.transactions || !data.categories || !data.version) {
      throw new Error('Arquivo de backup inválido');
    }

    return data;
  }
}
