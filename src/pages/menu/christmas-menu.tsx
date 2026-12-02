import type { FunctionalComponent } from 'preact';
import Styles from './christmas-menu.module.scss';

interface ChristmasMenuProps {
  path?: string;
}

const menuSections = [
  {
    title: 'STARTER',
    items: [
      {
        name: 'Melanzane al Forno.',
        description:
          'Baked aubergine, tomato, and buffalo mozzarella layered & finished with breadcrumbs and Parmesan',
      },
      {
        name: 'Bruschetta Trio.',
        description:
          'Ricotta, Parmesan & truffle oil; Buffalo mozzarella & pesto; seasoned tomatoes, basil & pesto',
      },
      {
        name: 'Arancini Misti.',
        description:
          'Random selection of crispy risotto balls filled with either ‘nduja or truffle',
      },
      {
        name: 'Foccacia con Parma & Burrata.',
        description:
          'Warm focaccia, Parma Ham, pulled burrata & fresh basil',
      },
    ],
  },
  {
    title: 'MAIN COURSE',
    items: [
      {
        name: 'Lasagna Bianca.',
        description:
          'White lasagna layered with chicken, mushrooms, spinach, bechamel & Parmesan',
      },
      {
        name: 'Penne alla Norma Piccante.',
        description:
          'Pasta with garlic, onions, & aubergine, cooked in a spicy tomato sauce and topped with buffalo mozzarella',
      },
      {
        name: 'Pollo alla Parmigiana.',
        description:
          'Breaded chicken breast, tomato sauce & melted mozzarella, served with roasted potatoes & mixed vegetables',
      },
      {
        name: 'Costolette d’Agnello.',
        description:
          'Grilled lamb cutlets, seasoned with rosmeary, salt & pepper, served with sauteed potatoes',
      },
    ],
  },
  {
    title: 'DESSERT',
    items: [
      {
        name: 'Chocolate Fudge Cake.',
        description: 'With vanilla ice cream',
      },
      {
        name: 'Panetonne Tradizionale.',
        description: 'With a warm milk chocolate sauce',
      },
      {
        name: 'Apple Crumble.',
        description: 'With custard on the side',
      },
    ],
  },
] as const;

export const ChristmasMenu: FunctionalComponent<ChristmasMenuProps> = () => (
  <div className={Styles.page}>
    <article className={Styles.menu} aria-labelledby="christmas-menu-title">
      <header className={Styles.header}>
        <h1 className={Styles.title} id="christmas-menu-title">
          Christmas Menu
        </h1>
        <p className={Styles.price}>
          <span className={Styles.bold}>£49.95</span>
          <span className={Styles.nobold}> PER PERSON (INC. GLASS OF PROSECCO)</span>
        </p>
      </header>

      <div className={Styles.sections}>
        {menuSections.map((section) => (
          <section className={Styles.section} key={section.title}>
            <h2 className={Styles.sectionTitle}>{section.title}</h2>
            <ul className={Styles.items}>
              {section.items.map((item) => (
                <li className={Styles.item} key={item.name}>
                  <strong>{item.name}</strong>{' '}
                  <span>{item.description}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </article>
  </div>
);
