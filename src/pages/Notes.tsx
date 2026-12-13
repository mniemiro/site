import { PaperList } from '../components/PaperList';

const Notes = () => {
  const notes = [
    {
      title: "Nielsen–Schreier implies choice",
      subtitle: "Preprint.",
      description: "In Zermelo-Fraenkel set theory, a set \\(X\\) regarded as a discrete space may possess nontrivial first cohomology. Building on the work of Blass and Diaconescu, we develop elementary techniques to quantify the axiom of choice in \\(H^1\\) and “embed” choice problems into an algebro-topological context. We apply this perspective to settle two old problems. First, we prove that abelian cohomology effectively measures choice over \\(X\\): the vanishing \\(H^1(X; A) = 0\\) for all abelian groups \\(A\\) is equivalent to (1) the axiom of choice over \\(X\\) and (2) the projectivity of the abelian group \\(\\mathbb{Z}[X]\\). This disproves a conjecture of Blass and recovers his characterizations of choice. Second, we prove that the Nielsen–Schreier theorem (that every subgroup of a free group is free) implies abelian vanishing, hence the axiom of choice. This settles an open problem dating back to 1930.",
      date: "2026",
      link: "/docs/nielsen_schreier.pdf",
      arxiv: "https://arxiv.org/abs/2612.02977"
    },
    {
      title: "Ambidexterity and Semiadditivity",
      subtitle: "In preparation",
      description: "My paper for the University of Chicago 2023 REU. Thanks to Peter May for advising me.",
      date: "2023",
      link: "#",
      arxiv: ""
    },
    {
      title: "The Adams Conjecture and the K-theory of finite fields",
      subtitle: <>Chicago REU 2022, Joint w/ <a href="https://zhongzhang-math.github.io/about/" className="no-underline" target="_blank" rel="noopener noreferrer">Zhong Zhang</a></>,
      description: "My paper written at the University of Chicago 2022 REU. Thanks to Peter May for advising us.",
      date: "2022",
      link: "/docs/reu_2022_paper.pdf",
      arxiv: ""
    },
    {
      title: "The derived functor approach to sheaf cohomology",
      subtitle: "Chicago REU 2021",
      description: "My paper written at the University of Chicago 2021 REU. Thanks to Max Johnson for mentoring me.",
      date: "2021",
      link: "/docs/reu_2021_paper.pdf",
      arxiv: ""
    },
    {
      title: "Introduction to de Rham cohomology",
      subtitle: "Old notes",
      description: "Notes on de Rham cohomology I wrote a long time ago.",
      date: "2021",
      link: "/docs/de_rham_cohomology.pdf",
      arxiv: ""
    }
  ];

  const strayNotes = [
    {
      title: "BOOKMARKED Chromatic Homotopy Theory (252x) lecture notes by Jacob Lurie",
      subtitle: "Collated into one PDF, with bookmarks!!",
      description: "",
      date: "",
      link: "/docs/Lurie_252x_bookmarks.pdf",
      arxiv: ""
    }
  ];

  return (
    <div className="max-w-3xl">
      <PaperList papers={notes} />
      
      <h3 className="mt-8 text-lg font-medium text-right mb-4">
        Stray notes and links
      </h3>
      <PaperList papers={strayNotes} />
    </div>
  );
};

export default Notes;
