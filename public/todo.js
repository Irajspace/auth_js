async function loadTodos() {
  const token = localStorage.getItem("token");

  const res = await fetch("/add_todo", {
    headers: {
      "Authorization": `Bearer ${token}`
    }
  });

  const data = await res.text();
  console.log(data);
}
