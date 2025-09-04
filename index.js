const express = require('express');
const path = require('path');
const cors = require('cors');
const ejs = require('ejs');
const config = require('./config/default');

const app = express();
const PORT = config?.port || process.env.PORT || 3000;

/** 静态资源（按需修改目录名） */
app.use('/dist', express.static(path.join(__dirname, 'views'))); // 如无前端打包，可删
app.use('/data', express.static(path.join(__dirname, 'data')));

/** 视图引擎（如不渲染 HTML，可整段删除） */
app.set('views', path.join(__dirname, 'views')); // 你的目录原来叫 viewssss 就改回去
app.engine('html', ejs.__express);
app.set('view engine', 'html');

/** 解析请求体 */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/** CORS */
app.use(
  cors({
    origin: true,
    credentials: true,
    methods: ['GET','POST','PUT','DELETE','OPTIONS'],
    allowedHeaders: ['Origin','X-Requested-With','Content-Type','Accept','Authorization'],
  })
);


app.use((req, res, next) => {
  if (req.method === 'OPTIONS') return res.sendStatus(200);
  res.setHeader('X-Powered-By', '3.2.1');
  next();
});

app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});




/** 路由挂载（Router 写法） */
app.use('/', require('./routes/index'));
app.use('/files', require('./routes/files')); // 示例路由：/files/list

/** 404 */
app.use((req, res) => res.status(404).json({ message: 'Not Found' }));

/** 错误处理 */
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || 'Server Error' });
});

/** 启动 */
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
