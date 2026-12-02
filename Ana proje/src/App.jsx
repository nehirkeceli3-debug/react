
import { useEffect, useState } from "react";
import api from "./api";

function App() {
  const [veri, setVeri] = useState(null);
  const [mesaj, setMesaj] = useState("Backend kontrol ediliyor...");

  useEffect(() => {
    api.get("/istatistikler")
      .then((response) => {
        setVeri(response.data);
        setMesaj("Backend bağlantısı başarılı!");
      })
      .catch((error) => {
        console.error(error);
        setMesaj("Backend bağlantı hatası!");
      });
  }, []);

  return (
    <div style={{ padding: 30 }}>
      <h1>Hata Takip</h1>
      <h2>{mesaj}</h2>
      <pre>{JSON.stringify(veri, null, 2)}</pre>
    </div>
  );
}

export default App;
