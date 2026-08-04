// Example Build Script (Node.js)
import fs from 'fs';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';

const files = fs.readdirSync('./articles');
const indexData = [];

files.forEach((file) => {
  const fileContent = fs.readFileSync(`./articles/${file}`, 'utf-8');
  const { data, content } = matter(fileContent);
  
  // 1. Store light metadata for feed
  indexData.push({
    slug: data.slug,
    title: data.title,
    excerpt: data.excerpt || content.slice(0, 100) + '...',
  });

  // 2. Pre-render Markdown to HTML string & save individual JSON file
  const processedContent = remark().use(html).processSync(content);
  fs.writeFileSync(`./public/api/articles/${data.slug}.json`, JSON.stringify({
    title: data.title,
    html: processedContent.toString(),
  }));
});

// Save lightweight index for initial feed
fs.writeFileSync('./public/api/feed.json', JSON.stringify(indexData));