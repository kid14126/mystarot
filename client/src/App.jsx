import { useEffect, useState } from 'react';
import { History, Moon, Heart } from 'lucide-react';
import QuestionForm from './components/QuestionForm';
import ReadingResult from './components/ReadingResult';
import HistoryPanel from './components/HistoryPanel';
import PaymentModal from './components/PaymentModal';
import { useHistory } from './hooks/useHistory';
import { createReading, fetchSpreads } from './lib/api';

export default function App() {
  const [spreads, setSpreads] = useState([]);
  const [reading, setReading] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [historyOpen, setHistoryOpen] = useState(false);
  const [paymentOpen, setPaymentOpen] = useState(false);
  const { history, addReading, removeReading, clearHistory } = useHistory();

  useEffect(() => {
    fetchSpreads()
      .then((d) => setSpreads(d.spreads || []))
      .catch(() => {
        /* offline defaults in form */
      });
  }, []);

  const handleDraw = async ({ question, spreadId }) => {
    setLoading(true);
    setError('');
    try {
      const data = await createReading({ question, spreadId });
      setReading(data);
      addReading(data);
    } catch (err) {
      setError(err.message || 'Có lỗi xảy ra. Kiểm tra server API.');
    } finally {
      setLoading(false);
    }
  };

  const handleNew = () => {
    setReading(null);
    setError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectHistory = (item) => {
    setReading(item);
    setHistoryOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-dvh relative overflow-x-hidden text-purple-50">
      {/* Cosmic background */}
      <div className="fixed inset-0 -z-10 bg-[#07010f]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(88,28,135,0.35),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(126,34,206,0.2),transparent_50%),radial-gradient(ellipse_at_bottom_left,rgba(180,83,9,0.12),transparent_45%)]" />
        <div className="stars absolute inset-0 opacity-70" />
        <div className="absolute top-20 left-[10%] w-64 h-64 rounded-full bg-fuchsia-600/10 blur-3xl animate-float" />
        <div className="absolute bottom-32 right-[8%] w-72 h-72 rounded-full bg-violet-600/10 blur-3xl animate-float-delayed" />
      </div>

      <header className="sticky top-0 z-30 border-b border-white/5 bg-black/40 backdrop-blur-xl">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
          <button
            type="button"
            onClick={handleNew}
            className="flex items-center gap-2 font-serif text-lg text-amber-100 hover:text-amber-50 transition"
          >
            <Moon size={18} className="text-fuchsia-300" />
            Mystarot
          </button>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaymentOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm border border-amber-400/30 bg-amber-500/10 hover:bg-amber-500/20 text-amber-100 transition"
            >
              <Heart size={15} className="text-rose-300" />
              <span className="hidden xs:inline sm:inline">Ủng hộ</span>
            </button>
            <button
              type="button"
              onClick={() => setHistoryOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm border border-white/10 bg-white/5 hover:bg-white/10 text-purple-100 transition"
            >
              <History size={16} />
              Lịch sử
              {history.length > 0 && (
                <span className="ml-0.5 min-w-5 h-5 px-1 rounded-full bg-fuchsia-600 text-[11px] flex items-center justify-center">
                  {history.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-2 py-8 sm:py-12">
        {!reading ? (
          <>
            <QuestionForm
              spreads={spreads}
              loading={loading}
              onSubmit={handleDraw}
              onSupport={() => setPaymentOpen(true)}
            />
            {error && (
              <div className="max-w-xl mx-auto mt-4 px-4">
                <p className="text-center text-sm text-rose-300 bg-rose-950/40 border border-rose-500/30 rounded-2xl py-3 px-4">
                  ⚠️ {error}
                </p>
              </div>
            )}
          </>
        ) : (
          <ReadingResult
            reading={reading}
            onNew={handleNew}
            onSupport={() => setPaymentOpen(true)}
          />
        )}
      </main>

      <HistoryPanel
        open={historyOpen}
        onClose={() => setHistoryOpen(false)}
        history={history}
        onSelect={handleSelectHistory}
        onRemove={removeReading}
        onClear={clearHistory}
      />

      <PaymentModal open={paymentOpen} onClose={() => setPaymentOpen(false)} />
    </div>
  );
}
