export default function Stats({ items }) {
	if (!items.length)
		return (
			<p className="stats">
				Start adding some items to your packing list
			</p>
		);

	const totalItems = items.length;
	const packedItems = items.filter((items) => items.packed).length;
	const percentage = Math.round((packedItems / totalItems) * 100);
	return (
		<footer className="stats">
			<em>
				{percentage === 100
					? "You got everything! Ready to go"
					: `You have ${totalItems} items on your list, and you already packed
				${packedItems} (${percentage}%)}`}
			</em>
		</footer>
	);
}
