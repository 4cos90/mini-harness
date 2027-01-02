
import { writeFile } from 'node:fs/promises';
import { dirname, isAbsolute } from 'node:path';

export const writeTool = {
  definition: {
    name: 'write',
    description: '把文本内容写入 一个文件（仅支持绝对路径，会覆盖已有内容）。',
    input_schema: {
      type: 'object',
      properties: {
        path: {
          type: 'string',
          description: '要写入的文件绝对路径，例如 /Users/me/notes.md',
        },
        content: {
          type: 'string',
          description: '要写入的文本内容（UTF-8，可以是空字符串）',
        },
      },
      required: ['path', 'content'],
    },
  },

  // 真实实现：写本地文件系统，只接受绝对路径
  run: async ({ path: filePath, content }) => {
    if (typeof filePath !== 'string' || filePath.trim() === '') {
      throw new Error('write: path 必须是非空字符串');
    }

    // 注意：不能用 !content 判断，空字符串是合法的写入内容
    if (typeof content !== 'string') {
      throw new Error('write: content 必须是字符串');
    }

    // 只允许绝 对路径：相对路径会随 process.cwd() 漂移，行为不可控
    if (!isAbsolute(filePath)) {
      throw new Error(`write: 只支持绝对路径，收到 \"${filePath}\"`);
    }

    try {
      await writeFile(filePath, content, 'utf8');
    } catch (err) {
      switch (err.code) {
        case 'ENOENT':
          throw new Error(`write: 目录不存在：${dirname(filePath)}`);
        case 'EISDIR':
          throw new Error(`write: 这是一个目录，不是文件：${filePath}`);
        case 'EACCES':
          throw new Error(`write: 没有权限写入：${filePath}`);
        case 'ENOSPC':
          throw new Error(`write: 磁盘空间不足：${filePath}`);
        case 'EROFS':
          throw new Error(`write: 文件系统只读：${filePath}`);
        default:
          throw new Error(`write: 写入失败 ${filePath}：${err.message}`);
      }
    }

    // 返回摘要而不是回传内容：模型只需要知道写没写成功、写了多少
    return `已写入 ${filePath}（${Buffer.byteLength(content, 'utf8')} 字节）`;
  },
};