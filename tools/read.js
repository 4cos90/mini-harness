import { readFile } from 'node:fs/promises';
import { isAbsolute } from 'node:path';

export const readTool = {
  definition: {
    name: 'read',
    description: '读取 一个文件的文本内容（仅支持绝对路径）。',
    input_schema: {
      type: 'object',
      properties: {
        path: {
          type: 'string',
          description: '要读取的文件绝对路径，例如 /Users/me/notes.md',
        },
      },
      required: ['path'],
    },
  },

  // 真实实现：读本地文件系统，只接受绝对路径
  run: async ({ path: filePath }) => {
    if (typeof filePath !== 'string' || filePath.trim() === '') {
      throw new Error('read: path 必须是非空字符串');
    }

    // 只允许绝对路径：相对路径会随 process.cwd() 漂移，行为不可控
    if (!isAbsolute(filePath)) {
      throw new Error(`read: 只支持绝对路径，收到 \"${filePath}\"`);
    }

    try {
      return await readFile(filePath, 'utf8');
    } catch (e) {
      switch (e.code) {
        case 'ENOENT':
          throw new Error(`read:  文件不存在：${filePath}`);
        case 'EISDIR':
          throw new Error(`read: 这是一个目录，不是文件：${filePath}`);
        case 'EACCES':
          throw new Error(`read: 没有权限读取：${filePath}`);
        default:
          throw new Error(`read: 读取失败 ${filePath}：${e.message}`);
      }
    }
  },
};