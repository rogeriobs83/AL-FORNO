import type { FunctionalComponent } from "preact";
import { Hero } from "./components/hero";
import About from "./components/about";
import { Contact } from "./components/contact";
import { Times } from "./components/review";
import Social from "./components/social";
import styles from "./home.module.scss";
import Special from "./components/special";
import { ReservationForm } from "../../components/reservation/reservationForm";
import { useState, useEffect, useCallback } from 'preact/hooks';
import Popup from "../pop-up/popup";

interface HomeProps {
  path?: string;
}

const PopupWithClose = Popup as unknown as FunctionalComponent<{
  onClose: () => void;
}>;

const STORAGE_KEY = 'alforno:holiday-2026-seen';
const SHOW_UNTIL = new Date('2027-01-05T00:00:00');

export const Home: FunctionalComponent<HomeProps> = () => {
  const [showPopup, setShowPopup] = useState(false);

  const checkPopup = useCallback(() => {
    const seen = localStorage.getItem(STORAGE_KEY);
    const now = new Date();
    if (!seen && now < SHOW_UNTIL) {
      setShowPopup(true);
    }
  }, []);

  useEffect(() => {
    checkPopup();
  }, [checkPopup]);

  const handleClosePopup = () => {
    localStorage.setItem(STORAGE_KEY, 'true');
    setShowPopup(false);
  };

  return (
    <>
      <div className={styles.home_container}>
        <Hero />
        <About />
        <Special />
        <Times />
        <Contact />
        <ReservationForm />
        <Social />
      </div>
      {showPopup && <PopupWithClose onClose={handleClosePopup} />}
    </>
  );
};
