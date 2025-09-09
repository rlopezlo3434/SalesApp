import { API_URL_VENTAS } from "../components/env/env";

export const getClientesByPersonal = async (
  personalId: number,
  token: string
) => {
  try {
    const response = await fetch(
      `${API_URL_VENTAS}Cliente/listClienteByPersonal?idPersonal=${personalId}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Error al llamar API:", error);
    throw error;
  }
};

export const getTiendasByCliente = async (clienteId: number, token: string) => {
  try {
    const response = await fetch(
      `${API_URL_VENTAS}Cliente/listTiendaByCliente?idCliente=${clienteId}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );
    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Error al llamar API:", error);
    throw error;
  }
};

export const getListConficionesPago = async (token: string) => {
  try {
    const response = await fetch(
      `${API_URL_VENTAS}CondicionPago/listCondicionPago`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );
    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Error al llamar API:", error);
    throw error;
  }
};
