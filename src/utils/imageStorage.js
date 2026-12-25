export function saveImageHistory(history) {
  localStorage.setItem("imageHistory", JSON.stringify(history));
}

export function getImageHistory() {
  return JSON.parse(localStorage.getItem("imageHistory")) || [];
}

export function deleteImageHistory(id) {
  const history = getImageHistory();

  const updatedHistory = history.filter(
    (item) => item.id !== id
  );

  saveImageHistory(updatedHistory);

  return updatedHistory;
}


export function clearImageHistory() {
  localStorage.removeItem("imageHistory");
}