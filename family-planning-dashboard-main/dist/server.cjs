var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server.ts
var import_config = require("dotenv/config");
var import_express = __toESM(require("express"), 1);
var import_path = __toESM(require("path"), 1);
var import_fs = __toESM(require("fs"), 1);
var import_os = __toESM(require("os"), 1);
var import_vite = require("vite");

// src/types.ts
function createEmptyAgeRecord(defaultValue) {
  return {
    under_20: defaultValue,
    age_20_24: defaultValue,
    age_25_29: defaultValue,
    age_30_34: defaultValue,
    over_35: defaultValue
  };
}
function createEmptySection1() {
  return {
    new_client: createEmptyAgeRecord(0),
    secondary_client: createEmptyAgeRecord(0),
    repeat_client: createEmptyAgeRecord(0),
    get_method: createEmptyAgeRecord(0),
    change_method: createEmptyAgeRecord(0),
    followup: createEmptyAgeRecord(0),
    maintenance: createEmptyAgeRecord(0),
    remove_loop: createEmptyAgeRecord(0),
    consultation: createEmptyAgeRecord(0),
    nullipara: createEmptyAgeRecord(0),
    single_child: createEmptyAgeRecord(0),
    two_children: createEmptyAgeRecord(0),
    three_children: createEmptyAgeRecord(0),
    four_plus: createEmptyAgeRecord(0)
  };
}
function createEmptySection2() {
  const defaultCell = () => ({ clients: 0, quantity: 0 });
  return {
    pills_mini: {
      under_20: defaultCell(),
      age_20_24: defaultCell(),
      age_25_29: defaultCell(),
      age_30_34: defaultCell(),
      over_35: defaultCell()
    },
    pills_combined: {
      under_20: defaultCell(),
      age_20_24: defaultCell(),
      age_25_29: defaultCell(),
      age_30_34: defaultCell(),
      over_35: defaultCell()
    },
    iud_loop: {
      under_20: defaultCell(),
      age_20_24: defaultCell(),
      age_25_29: defaultCell(),
      age_30_34: defaultCell(),
      over_35: defaultCell()
    },
    condom: {
      under_20: defaultCell(),
      age_20_24: defaultCell(),
      age_25_29: defaultCell(),
      age_30_34: defaultCell(),
      over_35: defaultCell()
    },
    injection_mini: {
      under_20: defaultCell(),
      age_20_24: defaultCell(),
      age_25_29: defaultCell(),
      age_30_34: defaultCell(),
      over_35: defaultCell()
    },
    vaginal_cream: {
      under_20: defaultCell(),
      age_20_24: defaultCell(),
      age_25_29: defaultCell(),
      age_30_34: defaultCell(),
      over_35: defaultCell()
    },
    others: {
      under_20: defaultCell(),
      age_20_24: defaultCell(),
      age_25_29: defaultCell(),
      age_30_34: defaultCell(),
      over_35: defaultCell()
    },
    consultation_only: {
      under_20: defaultCell(),
      age_20_24: defaultCell(),
      age_25_29: defaultCell(),
      age_30_34: defaultCell(),
      over_35: defaultCell()
    }
  };
}

// server.ts
var DB_FILE = import_path.default.join(process.cwd(), "data.json");
var DEFAULT_CENTERS = [
  { id: "1", name: "\u0627\u0644\u0632\u0647\u0631\u0627\u0621", username: "\u0632", password: "\u0632" },
  { id: "2", name: "\u0628\u0627\u0628\u0644", username: "\u0644", password: "\u0644" },
  { id: "3", name: "\u0627\u0644\u0647\u0627\u062F\u064A", username: "\u0647", password: "\u0647" },
  { id: "4", name: "\u0645\u0631\u062C\u0627\u0646", username: "\u0645", password: "\u0645" },
  { id: "5", name: "\u0627\u0644\u062E\u0627\u0644\u0635\u0629", username: "\u062E", password: "\u062E" },
  { id: "6", name: "\u0627\u0644\u0628\u0627\u0642\u0631", username: "\u0628", password: "\u0628" },
  { id: "7", name: "\u0627\u0644\u0646\u0647\u0636\u0629", username: "\u0646", password: "\u0646" },
  { id: "8", name: "\u0627\u0644\u0642\u0627\u0636\u064A\u0629", username: "\u0642", password: "\u0642" },
  { id: "9", name: "\u0646\u0627\u062F\u0631", username: "\u062F", password: "\u062F" },
  { id: "10", name: "\u0627\u0644\u0643\u0648\u062B\u0631", username: "\u0643", password: "\u0643" },
  { id: "11", name: "\u0627\u0644\u0648\u0631\u062F\u064A\u0629", username: "\u0648", password: "\u0648" }
];
function readDb() {
  try {
    if (import_fs.default.existsSync(DB_FILE)) {
      const content = import_fs.default.readFileSync(DB_FILE, "utf-8");
      const db = JSON.parse(content);
      if (!db.centers) {
        db.centers = [...DEFAULT_CENTERS];
      } else {
        const babil = db.centers.find((c) => c.name === "\u0628\u0627\u0628\u0644" || c.id === "2");
        if (babil && babil.username === "\u0628\u0627\u0628\u0644") {
          babil.username = "\u0644";
          babil.password = "\u0644";
          import_fs.default.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), "utf-8");
        }
      }
      if (!db.records) db.records = [];
      let migrated = false;
      db.records.forEach((r) => {
        if (r.locked === void 0) {
          r.locked = true;
          migrated = true;
        }
      });
      if (migrated) writeDb(db);
      return db;
    }
  } catch (err) {
    console.error("Error reading DB file, recreating default.", err);
  }
  const defaultDb = {
    centers: [...DEFAULT_CENTERS],
    records: []
  };
  writeDb(defaultDb);
  return defaultDb;
}
function writeDb(db) {
  try {
    import_fs.default.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), "utf-8");
  } catch (err) {
    console.error("Error writing DB file", err);
  }
}
async function startServer() {
  const app = (0, import_express.default)();
  const PORT = parseInt(process.env.PORT || "3000", 10);
  const HOST = process.env.HOST || "0.0.0.0";
  app.use(import_express.default.json());
  app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS");
    res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
    if (req.method === "OPTIONS") {
      res.sendStatus(200);
      return;
    }
    next();
  });
  app.post("/api/auth/login", (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
      res.status(400).json({ error: "\u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0648\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u0645\u0637\u0644\u0648\u0628\u0629" });
      return;
    }
    if (username === "1" && password === "1") {
      res.json({
        user: {
          id: "master",
          name: "\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0646\u0638\u0627\u0645 (\u0627\u0644\u0645\u0627\u0633\u062A\u0631)",
          role: "master"
        }
      });
      return;
    }
    const db = readDb();
    const center = db.centers.find(
      (c) => c.username.trim() === username.trim() && c.password.trim() === password.trim()
    );
    if (center) {
      res.json({
        user: {
          id: center.id,
          name: center.name,
          role: "center"
        }
      });
      return;
    }
    if (username.trim() === "\u0644" && password.trim() === "\u0644") {
      const babil = db.centers.find((c) => c.name === "\u0628\u0627\u0628\u0644");
      if (babil) {
        res.json({
          user: {
            id: babil.id,
            name: babil.name,
            role: "center"
          }
        });
        return;
      }
    }
    res.status(401).json({ error: "\u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0623\u0648 \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u063A\u064A\u0631 \u0635\u062D\u064A\u062D\u0629" });
  });
  app.get("/api/centers", (req, res) => {
    const db = readDb();
    res.json(db.centers);
  });
  app.post("/api/centers", (req, res) => {
    const { name, username, password } = req.body;
    if (!name || !username || !password) {
      res.status(400).json({ error: "\u062C\u0645\u064A\u0639 \u0627\u0644\u062D\u0642\u0648\u0644 \u0645\u0637\u0644\u0648\u0628\u0629 \u0644\u0644\u0645\u0631\u0643\u0632 \u0627\u0644\u062C\u062F\u064A\u062F" });
      return;
    }
    const db = readDb();
    const exists = db.centers.some((c) => c.name === name || c.username === username);
    if (exists) {
      res.status(400).json({ error: "\u062E\u0637\u0623: \u0627\u0633\u0645 \u0627\u0644\u0645\u0631\u0643\u0632 \u0623\u0648 \u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0645\u0643\u0631\u0631 \u0628\u0627\u0644\u0641\u0639\u0644" });
      return;
    }
    const newCenter = {
      id: String(Date.now()),
      name,
      username,
      password
    };
    db.centers.push(newCenter);
    writeDb(db);
    res.json(newCenter);
  });
  app.put("/api/centers/:id", (req, res) => {
    const { id } = req.params;
    const { name, username, password } = req.body;
    const db = readDb();
    const centerIndex = db.centers.findIndex((c) => c.id === id);
    if (centerIndex === -1) {
      res.status(404).json({ error: "\u0627\u0644\u0645\u0631\u0643\u0632 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F" });
      return;
    }
    db.centers[centerIndex] = {
      ...db.centers[centerIndex],
      name: name || db.centers[centerIndex].name,
      username: username || db.centers[centerIndex].username,
      password: password || db.centers[centerIndex].password
    };
    writeDb(db);
    res.json(db.centers[centerIndex]);
  });
  app.delete("/api/centers/:id", (req, res) => {
    const { id } = req.params;
    const db = readDb();
    db.centers = db.centers.filter((c) => c.id !== id);
    db.records = db.records.filter((r) => r.centerId !== id);
    writeDb(db);
    res.json({ success: true, message: "\u062A\u0645 \u062D\u0630\u0641 \u0627\u0644\u0645\u0631\u0643\u0632 \u0648\u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062A\u0627\u0628\u0639\u0629 \u0644\u0647 \u0628\u0646\u062C\u0627\u062D" });
  });
  app.get("/api/records", (req, res) => {
    const { centerId, month, year, fromDate, toDate } = req.query;
    const db = readDb();
    let filtered = db.records;
    if (centerId) filtered = filtered.filter((r) => r.centerId === centerId);
    if (month) filtered = filtered.filter((r) => r.month === Number(month));
    if (year) filtered = filtered.filter((r) => r.year === Number(year));
    if (fromDate && toDate) {
      const fDate = new Date(fromDate);
      const tDate = new Date(toDate);
      filtered = filtered.filter((r) => {
        const rDate = new Date(r.dateCreated);
        return rDate >= fDate && rDate <= tDate;
      });
    }
    res.json(filtered);
  });
  app.post("/api/records", (req, res) => {
    const { centerId, month, year, section1, section2, advisorName, programManager, directorName } = req.body;
    if (!centerId || !month || !year || !section1 || !section2) {
      res.status(400).json({ error: "\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0625\u062D\u0635\u0627\u0626\u064A\u0629 \u063A\u064A\u0631 \u0645\u0643\u062A\u0645\u0644\u0629" });
      return;
    }
    const db = readDb();
    const existingIndex = db.records.findIndex(
      (r) => r.centerId === centerId && r.month === Number(month) && r.year === Number(year)
    );
    if (existingIndex !== -1 && db.records[existingIndex].locked) {
      res.status(403).json({ error: "\u0627\u0644\u0625\u062D\u0635\u0627\u0626\u064A\u0629 \u0645\u0642\u0641\u0644\u0629 \u0648\u0644\u0627 \u064A\u0645\u0643\u0646 \u062A\u0639\u062F\u064A\u0644\u0647\u0627. \u064A\u0631\u062C\u0649 \u0637\u0644\u0628 \u0641\u062A\u062D\u0647\u0627 \u0645\u0646 \u0627\u0644\u0645\u0627\u0633\u062A\u0631." });
      return;
    }
    const isNew = existingIndex === -1;
    const recordPayload = {
      centerId,
      month: Number(month),
      year: Number(year),
      dateCreated: isNew ? (/* @__PURE__ */ new Date()).toISOString() : db.records[existingIndex].dateCreated,
      section1,
      section2,
      advisorName,
      programManager,
      directorName,
      locked: true
    };
    if (!isNew) {
      db.records[existingIndex] = recordPayload;
    } else {
      db.records.push(recordPayload);
    }
    writeDb(db);
    res.json({ success: true, record: recordPayload });
  });
  app.patch("/api/records/request-unlock", (req, res) => {
    const { centerId, month, year, message } = req.body;
    if (!centerId || !month || !year) {
      res.status(400).json({ error: "\u0628\u064A\u0627\u0646\u0627\u062A \u063A\u064A\u0631 \u0645\u0643\u062A\u0645\u0644\u0629" });
      return;
    }
    const db = readDb();
    const existing = db.records.find(
      (r) => r.centerId === centerId && r.month === Number(month) && r.year === Number(year)
    );
    if (!existing) {
      res.status(404).json({ error: "\u0627\u0644\u0633\u062C\u0644 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F" });
      return;
    }
    if (!existing.locked) {
      res.json({ success: true, message: "\u0627\u0644\u0633\u062C\u0644 \u0645\u0641\u062A\u0648\u062D \u0623\u0635\u0644\u0627\u064B" });
      return;
    }
    existing.unlockRequested = true;
    existing.unlockMessage = message || "";
    writeDb(db);
    res.json({ success: true, message: "\u062A\u0645 \u0625\u0631\u0633\u0627\u0644 \u0637\u0644\u0628 \u0641\u062A\u062D \u0627\u0644\u0633\u062C\u0644 \u0625\u0644\u0649 \u0627\u0644\u0645\u0627\u0633\u062A\u0631" });
  });
  app.patch("/api/records/unlock", (req, res) => {
    const { centerId, month, year } = req.body;
    if (!centerId || !month || !year) {
      res.status(400).json({ error: "\u0628\u064A\u0627\u0646\u0627\u062A \u063A\u064A\u0631 \u0645\u0643\u062A\u0645\u0644\u0629" });
      return;
    }
    const db = readDb();
    const existing = db.records.find(
      (r) => r.centerId === centerId && r.month === Number(month) && r.year === Number(year)
    );
    if (!existing) {
      res.status(404).json({ error: "\u0627\u0644\u0633\u062C\u0644 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F" });
      return;
    }
    existing.locked = false;
    existing.unlockRequested = false;
    existing.unlockMessage = "";
    writeDb(db);
    res.json({ success: true, message: "\u062A\u0645 \u0641\u062A\u062D \u0627\u0644\u0633\u062C\u0644 \u0644\u0644\u062A\u0639\u062F\u064A\u0644" });
  });
  app.get("/api/records/unlock-requests", (req, res) => {
    const db = readDb();
    const pending = db.records.filter((r) => r.unlockRequested);
    res.json(pending);
  });
  app.get("/api/records/annual", (req, res) => {
    const { centerId, year } = req.query;
    const db = readDb();
    let filtered = db.records;
    if (centerId && centerId !== "all") filtered = filtered.filter((r) => r.centerId === centerId);
    if (year) filtered = filtered.filter((r) => r.year === Number(year));
    const latestByMonth = {};
    const monthsFound = [];
    for (let m = 1; m <= 12; m++) {
      const monthRecords = filtered.filter((r) => r.month === m);
      if (monthRecords.length > 0) {
        monthRecords.sort((a, b) => new Date(b.dateCreated).getTime() - new Date(a.dateCreated).getTime());
        latestByMonth[m] = monthRecords[0];
        monthsFound.push(m);
      }
    }
    const totalSection1 = createEmptySection1();
    monthsFound.forEach((m) => {
      const rec = latestByMonth[m];
      Object.keys(rec.section1).forEach((key) => {
        Object.keys(rec.section1[key]).forEach((age) => {
          totalSection1[key][age] = (totalSection1[key][age] || 0) + (rec.section1[key][age] || 0);
        });
      });
    });
    const totalSection2 = createEmptySection2();
    monthsFound.forEach((m) => {
      const rec = latestByMonth[m];
      Object.keys(rec.section2).forEach((key) => {
        Object.keys(rec.section2[key]).forEach((age) => {
          totalSection2[key][age].clients = (totalSection2[key][age].clients || 0) + (rec.section2[key][age].clients || 0);
          totalSection2[key][age].quantity = (totalSection2[key][age].quantity || 0) + (rec.section2[key][age].quantity || 0);
        });
      });
    });
    res.json({ monthsFound, total: { section1: totalSection1, section2: totalSection2 } });
  });
  if (process.env.NODE_ENV !== "production") {
    const vite = await (0, import_vite.createServer)({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = import_path.default.join(process.cwd(), "dist");
    app.use(import_express.default.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(import_path.default.join(distPath, "index.html"));
    });
  }
  app.listen(PORT, HOST, () => {
    const addresses = [];
    const ifaces = import_os.default.networkInterfaces();
    Object.keys(ifaces).forEach((ifname) => {
      (ifaces[ifname] || []).forEach((iface) => {
        if (iface.family === "IPv4" && !iface.internal) {
          addresses.push(`http://${iface.address}:${PORT}`);
        }
      });
    });
    console.log(`
  \u2705 Server running on network:`);
    addresses.forEach((addr) => console.log(`     ${addr}`));
    console.log(`     http://localhost:${PORT} (local)
`);
  });
}
startServer();
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
//# sourceMappingURL=server.cjs.map
