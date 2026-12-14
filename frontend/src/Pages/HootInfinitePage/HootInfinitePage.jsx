import * as hootService from "../../services/hootService";
import { useEffect, useState, useRef, useCallback } from "react";
import Header from "../../Components/Header/Header.jsx";
import SearchComponent from "../../Components/SearchComponent/SearchComponent.jsx";
import HootCard from "../../Components/HootCard/HootCard";
import Spinner from "../../Components/Spinner/Spinner";
import HootForm from "../../Components/HootForm/HootForm";
import HootFormMobile from "../../Components/HootFormMobile/HootFormMobile";
import "./HootInfinatePage.css";

export default function HootInfinatePage({ user, setUser }) {
  const [hoots, setHoots] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const observer = useRef(null);

  const lastHootRef = useCallback(
    (node) => {
      if (loading) return;

      if (observer.current) {
        observer.current.disconnect();
      }

      if (!node || !hasMore) return;

      observer.current = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting && hasMore && !loading) {
            setPage((prev) => prev + 1);
          }
        },
        {
          rootMargin: "200px",
        },
      );

      observer.current.observe(node);
    },
    [loading, hasMore],
  );

  useEffect(() => {
    let cancelled = false;

    const fetchHoots = async () => {
      setLoading(true);

      try {
        const { data, hasMore: more } = await hootService.getPaginated(page);

        if (!cancelled) {
          setHoots((prev) => {
            const existingIds = new Set(prev.map((hoot) => hoot._id));

            const newHoots = data.filter((hoot) => !existingIds.has(hoot._id));

            return [...prev, ...newHoots];
          });

          setHasMore(more);
        }
      } catch (err) {
        if (!cancelled) {
          console.error("Failed to load hoots", err);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchHoots();

    return () => {
      cancelled = true;
    };
  }, [page]);

  useEffect(() => {
    return () => {
      if (observer.current) {
        observer.current.disconnect();
      }
    };
  }, []);

  const handleAddHoot = async (formData) => {
    const createdHoot = await hootService.create(formData);

    setHoots((prev) => [createdHoot, ...prev]);
    setShowForm(false);

    return createdHoot;
  };

  useEffect(() => {
    const script = document.createElement("script");

    script.type = "text/javascript";
    script.async = true;
    script.src = "https://affiliate.klook.com/widget/fetch-iframe-init.js";

    document.body.appendChild(script);

    return () => {
      script.remove();
    };
  }, []);

  return (
    <section style={{ marginTop: "24px" }}>
      <div className="wide">
        <main className="mainly">
          {hoots.map((hoot, index) => {
            const isLast = index === hoots.length - 1;

            return (
              <div key={hoot._id} className="hoot-feed-item">
                <HootCard
                  hoot={hoot}
                  user={user}
                  setUser={setUser}
                  ref={isLast ? lastHootRef : null}
                />
              </div>
            );
          })}

          {loading && <Spinner />}

          {!hasMore && <p className="end-message">No more hoots.</p>}
        </main>
        <div>
          <aside className="formerly">
            <HootForm handleAddHoot={handleAddHoot} />
          </aside>
          <div className="widget">
            <ins
              className="klk-aff-widget"
              data-wid="93395"
              data-bgtype="Play"
              data-adid="1646148"
              data-lang="en-BS"
              data-prod="banner"
              data-width="300"
              data-height="250"
            >
              <a href="//www.klook.com/?aid=">Klook.com</a>
            </ins>
          </div>
        </div>
      </div>
    </section>
  );
}
