import { motion, AnimatePresence } from 'framer-motion';
import { History, Trash2, X } from 'lucide-react';

export default function HistoryPanel({ open, onClose, history, onSelect, onRemove, onClear }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-gradient-to-b from-indigo-950 to-black border-l border-purple-500/30 shadow-2xl flex flex-col"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 280, damping: 30 }}
          >
            <div className="flex items-center justify-between p-4 border-b border-white/10">
              <div className="flex items-center gap-2 text-amber-100">
                <History size={18} />
                <h2 className="font-serif text-lg">Lịch sử trải bài</h2>
              </div>
              <div className="flex items-center gap-2">
                {history.length > 0 && (
                  <button
                    type="button"
                    onClick={onClear}
                    className="text-xs text-rose-300/80 hover:text-rose-200 px-2 py-1 rounded-lg hover:bg-white/5"
                  >
                    Xóa tất cả
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="p-2 rounded-full hover:bg-white/10 text-purple-200"
                  aria-label="Đóng"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-3 space-y-2">
              {history.length === 0 && (
                <p className="text-center text-purple-300/50 text-sm py-12">
                  Chưa có trải bài nào. ✨<br />
                  Rút bài đầu tiên của bạn!
                </p>
              )}
              {history.map((item) => (
                <div
                  key={item.id}
                  className="group rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 p-3 transition"
                >
                  <button type="button" className="w-full text-left" onClick={() => onSelect(item)}>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-xs text-purple-300/70">
                        {item.spread?.emoji} {item.spread?.nameVi}
                      </span>
                      <span className="text-[10px] text-purple-400/50">
                        {new Date(item.drawnAt || item.savedAt).toLocaleString('vi-VN')}
                      </span>
                    </div>
                    <p className="text-sm text-amber-50/90 line-clamp-2 font-medium">
                      {item.question || 'Thông điệp tổng quát'}
                    </p>
                    <div className="flex gap-1 mt-2 flex-wrap">
                      {(item.cards || []).map((c, i) => (
                        <span
                          key={i}
                          className="text-[11px] px-1.5 py-0.5 rounded-md bg-black/30 text-purple-100/80"
                        >
                          {c.emoji} {c.nameVi}
                          {c.reversed ? ' ↺' : ''}
                        </span>
                      ))}
                    </div>
                  </button>
                  <div className="flex justify-end mt-1">
                    <button
                      type="button"
                      onClick={() => onRemove(item.id)}
                      className="p-1.5 rounded-lg text-rose-300/50 hover:text-rose-300 hover:bg-rose-950/40 opacity-0 group-hover:opacity-100 transition"
                      aria-label="Xóa"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
