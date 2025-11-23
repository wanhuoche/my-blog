import { Link } from "react-router-dom";
import './index.css'
// Home.js
function Home() {
  return (
    <>
      <section className="hero">
        <h1>KingTrain's blog</h1>
        <p>记录前端开发、React、部署与设计的点滴</p>
        <div className="hero-button">
          <Link to="/Articles" className="btn primary">最新文章</Link>
          <Link to="/AboutUs" className="btn secondary">关于我们</Link>
        </div>
      </section>

      <section id="posts" class="posts">
        <h2>最新文章</h2>
        <div class="post-list">
          <article class="post-card">
            <h3>React Todo 应用部署</h3>
            <p class="date">2025-11-20</p>
            <p class="excerpt">一步步讲解如何将 React 项目部署到 GitHub Pages。</p>
          </article>
          <article class="post-card">
            <h3>CSS Grid 布局技巧</h3>
            <p class="date">2025-11-18</p>
            <p class="excerpt">用 Grid 实现响应式卡片布局的最佳实践。</p>
          </article>
        </div>
      </section>

      <nav class="tags">
        <span class="tag">React</span>
        <span class="tag">CSS</span>
        <span class="tag">部署</span>
        <span class="tag">工具</span>
      </nav>

      <section id="about" class="about">
      <h2>关于我</h2>
      <p>前端开发者，专注 React、CSS、部署与自动化。</p>
      <div class="projects">
        <div class="project-card">
          <h3>React Todo App</h3>
          <p>一个简洁的任务管理应用，支持 GitHub Pages 部署。</p>
        </div>
        <div class="project-card">
          <h3>Portfolio Site</h3>
          <p>个人作品集，展示项目卡片与博客文章。</p>
        </div>
      </div>
    </section>

    </>
  );
}
export default Home;
