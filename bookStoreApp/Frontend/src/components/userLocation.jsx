import { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const UserLocationMap = () => {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  const { latitude, longitude, staffName, photoUrl, address } =
    location.state || {};

  useEffect(() => {
    if (!latitude || !longitude) {
      return undefined;
    }

    const loadMap = () => {
      mapInstance.current = new window.google.maps.Map(mapRef.current, {
        center: { lat: latitude, lng: longitude },
        zoom: 10,
      });

      const marker = new window.google.maps.Marker({
        position: { lat: latitude, lng: longitude },
        map: mapInstance.current,
        title: staffName,
      });

      const infoWindow = new window.google.maps.InfoWindow({
        content: `
          <div style="text-align: center;">
            <img src="${photoUrl}" alt="${staffName}" style="width: 50px; height: 50px; border-radius: 10%;" />
            <div>${staffName}</div>
            <div>${address}</div>
          </div>
        `,
      });

      infoWindow.open(mapInstance.current, marker);
    };

    if (window.google) {
      loadMap();
      return undefined;
    }

    const script = document.createElement("script");
    script.src =
      "https://maps.googleapis.com/maps/api/js?key=AIzaSyDePptgkVUlIev4emn3KxAq0EbXiOxyFBI";
    script.async = true;
    script.onload = loadMap;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, [latitude, longitude, staffName, photoUrl, address]);

  if (!latitude || !longitude) {
    return (
      <div className="min-h-screen bg-slate-100 px-6 py-12 transition-colors dark:bg-slate-950 dark:text-slate-100">
        <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 shadow-xl dark:border-slate-700 dark:bg-slate-800">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
            Store location unavailable
          </h1>
          <p className="mt-3 text-slate-600 dark:text-slate-300">
            Open the store list and choose a location to view directions.
          </p>
          <button
            className="mt-6 rounded-lg bg-pink-500 px-4 py-2 font-semibold text-white transition hover:bg-pink-600"
            onClick={() => navigate("/visit")}
          >
            Back to stores
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 px-6 py-8 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/70 dark:border-slate-700 dark:bg-slate-800 dark:shadow-black/20 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-pink-500">
              Store location
            </p>
            <h1 className="mt-2 text-3xl font-bold text-slate-900 dark:text-slate-100">
              {staffName}
            </h1>
            <p className="mt-2 text-slate-600 dark:text-slate-300">
              {address}
            </p>
          </div>
          <button
            className="rounded-lg bg-pink-500 px-4 py-2 font-semibold text-white transition hover:bg-pink-600"
            onClick={() => navigate("/visit")}
          >
            Back to stores
          </button>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-slate-700 dark:bg-slate-800">
          <div ref={mapRef} className="h-[750px] w-full" />
        </div>
      </div>
    </div>
  );
};

export default UserLocationMap;
