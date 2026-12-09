console.log(location.pathname);

const root = document.querySelector("#app");

const layouts = (content) => {
  return `
    <header>
    <a href="/">Trang chủ</a>
    <a href="/products">Sản phẩm</a>
    <a href="/cart">Giỏ hàng</a>
    <main>${content}</main>
    </header>
    `;
};
const routes = [
  {
    path: "/",
    render: () => {
      return " Trang chủ";
    },
  },

  {
    path: "/products",
    render: () => {
      return "Trang sản phẩm";
    },
  },

  {
    path: "/products/:slug",
    render: (params) => {
      return `Trang sản phẩm: ${params.slug}`;
    },
  },

  {
    path: "/cart",
    render: () => {
      return "Trang giỏ hàng";
    },
  },
];

function router(root, routes) {
  const currentPath = location.pathname;
  const route = routes.find((r) => {
    const routeParts = r.path.split("/").filter(Boolean);
    const currentPathParts = currentPath.split("/").filter(Boolean);
    if (routeParts.length !== currentPathParts.length) {
      return false;
    }
    for (let i = 0; i < routeParts.length; i++) {
      if (
        routeParts[i] !== currentPathParts[i] &&
        !routeParts[i].startsWith(":")
      ) {
        return false;
      }
    }
    return true;
  });
  if (route) {
    const params = {};
    const routeParts = route.path.split("/").filter(Boolean);
    const currentPathParts = currentPath.split("/").filter(Boolean);
    for (let i = 0; i < routeParts.length; i++) {
      if (routeParts[i].startsWith(":")) {
        params[routeParts[i].slice(1)] = currentPathParts[i];
      }
    }
    const content = route.render(params);
    root.innerHTML = layouts(content);
  }
}

document.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    e.preventDefault();
    const href = e.target.getAttribute("href");
    history.pushState(null, null, href);
    router(root, routes);
  }
});

// lang nghe su kien khi nguoi dung nhan back hoac forward tren trinh duyet
window.addEventListener("popstate", () => {
  router(root, routes);
});

router(root, routes);
