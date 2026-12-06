import type { APIRoute, GetStaticPaths } from 'astro';
import { publishedArticles } from '../../../data/articles';
import { site } from '../../../data/site';
import { renderArticleMarkdown } from '../../../utils/articleCite';

export const getStaticPaths: GetStaticPaths = () =>
  publishedArticles.map((article) => ({ params: { usecase: article.useCase, slug: article.slug }, props: { article } }));

export const GET: APIRoute = ({ props, site: origin }) => {
  const a = props.article;
  const url = new URL(`/reviews/${a.useCase}/${a.slug}/`, origin ?? 'https://www.healthcheck.org').href;
  return new Response(renderArticleMarkdown(a, url, site.name), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
