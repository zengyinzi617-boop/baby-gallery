# Baby Gallery - 宝宝成长相册

一个温馨的全屏轮播相册，展示宝宝的成长照片和视频。

## 功能

- 🎠 全屏自动轮播展示
- 💕 温馨渐变背景和流畅动画
- 📤 轻松上传照片/视频
- 🔒 密码保护
- 📱 响应式设计

## 快速部署

### Supabase 设置

1. 创建 Supabase 项目
2. 执行 SQL：

```sql
CREATE TABLE photos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    url TEXT NOT NULL,
    caption TEXT,
    date DATE,
    is_video BOOLEAN DEFAULT false
);

-- 创建存储桶
INSERT INTO storage.buckets (id, name, public) VALUES ('photos', 'photos', true);
INSERT INTO storage.buckets (id, name, public) VALUES ('videos', 'videos', true);
```

3. 设置环境变量

### Vercel 部署

1. Fork 此仓库
2. 在 Vercel 导入项目
3. 添加环境变量
4. Deploy!

## 使用

1. 打开网站，输入密码进入
2. 自动轮播展示所有照片
3. 点击右上角「管理上传」添加新照片
