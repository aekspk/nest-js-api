export function slugify(str: string) {
  // 'hello java'             =>    hello-java
  // 'hello      java'        =>    hello-java
  // 'Hello JAVA'             =>    hello-java
  // '  Hello JAVA   '        =>    hello-java

  const result = str
    .replace(/^\s+|\s+$/, '')
    .toLowerCase()
    .replace(/[^a-z0-9d-๛ -]/, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');

  return result;
}
