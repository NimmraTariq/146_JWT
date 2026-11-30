function getKomikInput(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return null;
  }

  const { title, description, author } = body;

  if (
    typeof title !== 'string' || !title.trim() ||
    typeof description !== 'string' || !description.trim() ||
    typeof author !== 'string' || !author.trim()
  ) {
    return null;
  }

  return {
    title: title.trim(),
    description: description.trim(),
    author: author.trim()
  };
}

module.exports = getKomikInput;
