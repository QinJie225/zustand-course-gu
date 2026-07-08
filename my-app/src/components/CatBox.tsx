import { useCatStore } from "../stores/catStore";

export const CatBox = () => {
  // Long
  //   const bigCats = useCatStore((state) => state.cats.bigCats);
  //   const smallCats = useCatStore((state) => state.cats.smallCats);
  //   const increaseBigCats = useCatStore((state) => state.increaseBigCats);
  //   const increaseSmallCats = useCatStore((state) => state.increaseSmallCats);
  //   const summary = useCatStore((state) => state.summary);

  // Simplified
  const {
    cats: { bigCats, smallCats },
    increaseBigCats,
    increaseSmallCats,
    summary,
  } = useCatStore();

  console.log(summary());
  return (
    <div className="box">
      <h1>CatBox</h1>
      <p>Big Cats: {bigCats}</p>
      <p>Small Cats: {smallCats}</p>
      <p>{Math.random()}</p>
      <div>
        <button onClick={increaseBigCats}>Add Big Cats</button>
        <button onClick={increaseSmallCats}>Add Small Cats</button>
      </div>
    </div>
  );
};
