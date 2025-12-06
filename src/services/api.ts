import type { Page } from "@/types/page";
import type { Template } from "@/types/template";
import type { Component } from "@/types/component";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api";

// Pages API
export const pagesApi = {
  getAll: async (): Promise<Page[]> => {
    const response = await fetch(`${API_URL}/pages`);
    if (!response.ok) throw new Error("Failed to fetch pages");
    return response.json();
  },

  getById: async (id: string): Promise<Page> => {
    const response = await fetch(`${API_URL}/pages/${id}`);
    if (!response.ok) throw new Error("Failed to fetch page");
    return response.json();
  },

  create: async (page: Omit<Page, "_id" | "createdAt" | "updatedAt">): Promise<Page> => {
    const response = await fetch(`${API_URL}/pages`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(page),
    });
    if (!response.ok) throw new Error("Failed to create page");
    return response.json();
  },

  update: async (id: string, page: Partial<Page>): Promise<Page> => {
    const response = await fetch(`${API_URL}/pages/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(page),
    });
    if (!response.ok) throw new Error("Failed to update page");
    return response.json();
  },

  delete: async (id: string): Promise<void> => {
    const response = await fetch(`${API_URL}/pages/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) throw new Error("Failed to delete page");
  },
};

// Templates API
export const templatesApi = {
  getAll: async (): Promise<Template[]> => {
    const response = await fetch(`${API_URL}/templates`);
    if (!response.ok) throw new Error("Failed to fetch templates");
    return response.json();
  },

  getById: async (id: string): Promise<Template> => {
    const response = await fetch(`${API_URL}/templates/${id}`);
    if (!response.ok) throw new Error("Failed to fetch template");
    return response.json();
  },

  create: async (template: Omit<Template, "_id" | "createdAt" | "updatedAt">): Promise<Template> => {
    const response = await fetch(`${API_URL}/templates`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(template),
    });
    if (!response.ok) throw new Error("Failed to create template");
    return response.json();
  },

  update: async (id: string, template: Partial<Template>): Promise<Template> => {
    const response = await fetch(`${API_URL}/templates/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(template),
    });
    if (!response.ok) throw new Error("Failed to update template");
    return response.json();
  },

  delete: async (id: string): Promise<void> => {
    const response = await fetch(`${API_URL}/templates/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) throw new Error("Failed to delete template");
  },
};

// Components API
export const componentsApi = {
  getAll: async (): Promise<Component[]> => {
    const response = await fetch(`${API_URL}/components`);
    if (!response.ok) throw new Error("Failed to fetch components");
    return response.json();
  },

  getById: async (id: string): Promise<Component> => {
    const response = await fetch(`${API_URL}/components/${id}`);
    if (!response.ok) throw new Error("Failed to fetch component");
    return response.json();
  },

  create: async (component: Omit<Component, "_id" | "createdAt" | "updatedAt">): Promise<Component> => {
    const response = await fetch(`${API_URL}/components`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(component),
    });
    if (!response.ok) throw new Error("Failed to create component");
    return response.json();
  },

  update: async (id: string, component: Partial<Component>): Promise<Component> => {
    const response = await fetch(`${API_URL}/components/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(component),
    });
    if (!response.ok) throw new Error("Failed to update component");
    return response.json();
  },

  delete: async (id: string): Promise<void> => {
    const response = await fetch(`${API_URL}/components/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) throw new Error("Failed to delete component");
  },
};
