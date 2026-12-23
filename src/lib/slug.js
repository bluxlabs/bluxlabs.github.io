export const slug = value =>
  String(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export const productUrl = product => `/products/${slug(product.name)}/`;
export const personUrl = person => `/team/${slug(person.name)}/`;
export const statementUrl = statement => `/statements/${slug(statement.title)}/`;
