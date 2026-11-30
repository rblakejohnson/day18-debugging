function BrokenList({ items }) {
  return (
    <div className="bug-box">
      <h4>BrokenList.jsx</h4>
      {/* BUG: Crashes if items is undefined */}
      {items.map((item) => (
        <p key={item.id}>{item.name}</p>
      ))}
    </div>
  );
}

export default BrokenList;
