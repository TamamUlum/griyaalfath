import React from 'react';

/**
 * BalancedGrid — Komponen layout global untuk mendistribusikan kartu/box secara seimbang.
 *
 * Menerapkan prinsip:
 * - Pembagian item otomatis berdasarkan total data:
 *   1 -> 1
 *   2 -> 2
 *   3 -> 3
 *   4 -> 2 + 2
 *   5 -> 3 + 2 (baris kedua terpusat di tengah)
 *   6 -> 3 + 3
 *   7 -> 4 + 3 (baris kedua terpusat di tengah)
 *   8 -> 4 + 4
 *   9 -> 3 + 3 + 3
 *   10 -> 5 + 5
 *   11 -> 4 + 4 + 3
 *   12 -> 4 + 4 + 4
 *   13 -> 5 + 4 + 4
 *   14 -> 5 + 5 + 4
 *   15 -> 5 + 5 + 5
 *
 * - Selisih jumlah item antarbaris maksimal 1.
 * - Lebar seluruh item dalam satu layout tetap 100% konsisten.
 * - Baris yang kekurangan item otomatis terpusat di tengah (justify-content: center).
 * - Responsif: Desktop (kolom seimbang), Tablet (2 kolom seimbang), Mobile (1 kolom).
 */
export default function BalancedGrid({
  children,
  className = '',
  count,
  cols,
  gap,
  style = {},
  id,
  as: Component = 'div',
  ...props
}) {
  const childCount = count ?? React.Children.count(children);

  return (
    <Component
      id={id}
      className={`balanced-grid ${className}`.trim()}
      data-count={childCount}
      {...(cols ? { 'data-cols': cols } : {})}
      style={{
        ...(gap ? { '--grid-gap': gap } : {}),
        ...style,
      }}
      {...props}
    >
      {children}
    </Component>
  );
}
