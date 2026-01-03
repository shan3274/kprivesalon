"use client"

import Link from 'next/link';
import { useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';

export type IMenu = {
  id: number;
  title: string;
  url: string;
  dropdown?: boolean;
  items?: IMenu[];
};

type MenuProps = {
  list: IMenu[];
};

const NavBar = ({ list }: MenuProps) => {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <MotionConfig transition={{ bounce: 0, type: 'tween', duration: 0.2 }}>
      <nav className={'relative'}>
        <ul className={'flex items-center gap-1'}>
          {list?.map((item) => {
            return (
              <li key={item.id} className={'relative'}>
                <Link
                  className={`
                    relative flex items-center justify-center rounded-lg px-4 py-2.5 transition-all text-[10px] tracking-[0.22em] uppercase font-medium
                    hover:bg-[var(--gold)]/10 hover:text-[var(--gold)]
                    ${hovered === item?.id ? 'bg-[var(--gold)]/10 text-[var(--gold)]' : 'text-[var(--ink)]'}
                  `}
                  onMouseEnter={() => setHovered(item.id)}
                  onMouseLeave={() => setHovered(null)}
                  href={item?.url}
                >
                  {item?.title}
                </Link>
                {hovered === item?.id && !item?.dropdown && (
                  <motion.div
                    layout
                    layoutId={`cursor`}
                    className={'absolute bottom-0 h-0.5 w-full bg-[var(--gold)]'}
                  />
                )}
                {item?.dropdown && hovered === item?.id && (
                  <div
                    className='absolute left-0 top-full z-50'
                    onMouseEnter={() => setHovered(item.id)}
                    onMouseLeave={() => setHovered(null)}
                  >
                    <motion.div
                      layout
                      transition={{ bounce: 0, duration: 0.2 }}
                      initial={{ y: 10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: 10, opacity: 0 }}
                      style={{
                        borderRadius: '12px',
                      }}
                      className='mt-3 flex min-w-[220px] flex-col rounded-xl bg-[var(--bg)] border-2 border-[var(--gold)]/30 shadow-2xl overflow-hidden backdrop-blur-md'
                      layoutId={'cursor'}
                    >
                      {item?.items?.map((nav, idx) => {
                        return (
                          <Link
                            key={`link-${nav?.id}`}
                            href={`${nav?.url}`}
                            className={`w-full px-4 py-3 text-sm text-[var(--ink)] hover:bg-[var(--gold)]/10 hover:text-[var(--gold)] transition-colors ${
                              idx !== item.items!.length - 1 ? 'border-b border-[var(--border)]' : ''
                            }`}
                          >
                            {nav?.title}
                          </Link>
                        );
                      })}
                    </motion.div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </MotionConfig>
  );
};

export default NavBar;
