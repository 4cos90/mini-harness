// 一个工具 = definition(发给模型) + run(自己执行)，name 只写一次
export const readTool = {
  definition: {
    name: 'read',
    description: '读取一个文件的文本内容。',
    input_schema: {
      type: 'object',
      properties: {
        path: { type: 'string', description: '要读取的文件路径' },
      },
      required: ['path'],
    },
  },

  // mock 实现：不碰真实文件系统，直接返回假内容，方便先跑通链路
  run: async ({ path }) => {
    console.log('tool call read -->', { path });
    return `[mock] ${path} 的内容：\n第一行\n第二行\n第三行`;
  },
};
