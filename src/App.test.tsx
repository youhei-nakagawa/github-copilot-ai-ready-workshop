import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import App from './App';

function renderApp(initialPath: string) {
  render(
    <MemoryRouter initialEntries={[initialPath]}>
      <App />
    </MemoryRouter>,
  );
}

describe('App routing', () => {
  it('商品一覧ページを表示する', () => {
    renderApp('/');

    expect(
      screen.getByRole('heading', { name: 'おすすめのアウトドア用品' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'ソーラー充電式フラッシュライトの詳細を見る' }),
    ).toHaveAttribute('href', '/product/1');
  });

  it('商品詳細ページを表示できる', () => {
    renderApp('/product/1');

    expect(
      screen.getByRole('heading', { name: 'ソーラー充電式フラッシュライト' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '一覧へ戻る' })).toHaveAttribute(
      'href',
      '/',
    );
  });

  it('存在しない商品IDのときにメッセージを表示する', () => {
    renderApp('/product/999');

    expect(
      screen.getByRole('heading', { name: '商品が見つかりませんでした' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '一覧へ戻る' })).toHaveAttribute(
      'href',
      '/',
    );
  });

  it('カードから詳細へ遷移し、一覧へ戻れる', () => {
    renderApp('/');

    fireEvent.click(
      screen.getByRole('link', {
        name: 'ソーラー充電式フラッシュライトの詳細を見る',
      }),
    );

    expect(
      screen.getByRole('heading', { name: 'ソーラー充電式フラッシュライト' }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('link', { name: '一覧へ戻る' }));

    expect(
      screen.getByRole('heading', { name: 'おすすめのアウトドア用品' }),
    ).toBeInTheDocument();
  });
});
