export default function Home() {
  return (
    <div className="w-full h-full flex flex-col">
      {/* first view (landing view) */}
      <div className="w-full flex flex-col items-center gap-[60px] px-28 py-20">
        <div>{/* Buy, Sell & Exchange Items with Ease */}</div>
        <div>{/* Big image of exchange of shoe for money */}</div>
        <div>{/* Trusted  And Partnered By */}</div>
      </div>

      {/* A smarter way to swap, sell, and Trade */}
      <div className="w-full flex flex-col items-center gap-12 px-[108px] py-20">
        <div>{/* A smarter way to swap, sell, and Trade */}</div>
        <div>{/* Designed Cards */}</div>
      </div>

      {/* We designed Pawnpal for people who trade with trust.  */}
      <div className="w-full flex flex-col items-start gap-12 px-28 py-20">
        <div>{/* We designed Pawnpal for people who trade with trust. */}</div>
        <div>{/* Profile Cards */}</div>
      </div>

      {/* Everything you need to know */}
      <div className="w-full flex flex-col items-center gap-12 px-28 py-20">
        <div>{/* Everything you need to know */}</div>
        <div>{/* Accordion, Use ShadCn */}</div>
      </div>

      {/* Looking for a better way to swap */}
      <div className="w-full flex items-center px-28 py-20">
        {/* Looking for a better way to swap */}
      </div>
    </div>
  );
}
