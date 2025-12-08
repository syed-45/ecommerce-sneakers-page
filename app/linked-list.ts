class LinkedList<T>{
  data: T;
  next: LinkedList<T> | null;
  prev: LinkedList<T> | null;
  constructor(src: T, next: LinkedList<T> | null = null, prev: LinkedList<T> | null = null) {
    this.data = src;
    this.next = next;
    this.prev = prev;
  }
}

function createCircularList<T>(data: T[]): LinkedList<T> | null {
  if (data.length === 0) return null;

  const nodes = data.map(t => new LinkedList(t));
  for (let i = 0; i < nodes.length; i++) {
    nodes[i].next = nodes[(i + 1) % nodes.length];
    nodes[i].prev = nodes[i === 0 ? 3 : i - 1];
  }
  return nodes[0];
}

// example usage / quick verification (prints 8 entries to show wrapping)
// const sources = ["/img1", "/img2", "/img3", "/img4"];
// const head = createCircularList(sources);

// let cur = head;
// for (let i = 0; i < 8 && cur; i++) {
//   console.log(i, cur.data);
//   cur = cur.prev;
// }

export { LinkedList, createCircularList };

const imageClasses = ["translate-x-0", "-translate-x-full", "-translate-x-[200%] hidden", "translate-x-full"]

export const imgClassesLinked = createCircularList(imageClasses)