export function buildTree(categories) {
  const map = new Map();
  const roots = [];

  // First pass: create a node for each category
  categories?.forEach(cat => {
    map.set(cat.id, { ...cat, children: [] });
  });

  // Second pass: link children to parents
  categories?.forEach(cat => {
        const node = map.get(cat.id);
        if (cat.parent_id === null) {
            roots.push(node);
        }
        else {
            const parent = map.get(cat.parent_id);
            if (parent){
                parent.children.push(node);
                map[node]=null;
            }
        }
    }
  );

  return roots;
}