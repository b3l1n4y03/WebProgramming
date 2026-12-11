import { Router, Request, Response } from "express";

class Kost {
  uitgave: string;
  prijs: number;

  constructor(uitgave: string, prijs: number) {
    this.uitgave = uitgave;
    this.prijs = prijs;
  }

  toJSON() {
    return {
      uitgave: this.uitgave,
      prijs: this.prijs,
    };
  }
}

class Reis {
  id: number;
  bestemming: string;
  jaar: number;
  kosten: Kost[];

  constructor(id: number, bestemming: string, jaar: number) {
    this.id = id;
    this.bestemming = bestemming;
    this.jaar = jaar;
    this.kosten = [];
  }

  toJSON() {
    return {
      id: this.id,
      bestemming: this.bestemming,
      jaar: this.jaar,
      kosten: this.kosten.map(k => k.toJSON()),
    };
  }
}

const router = Router();
const reizen: Reis[] = [];
let reisCounter = 1;

router.get("/reizen", (req: Request, res: Response) => {
  res.json(reizen.map(r => r.toJSON()));
});

router.post("/reis", (req: Request, res: Response) => {
  const { bestemming, jaar } = req.body;
  if (!bestemming || !jaar) {
    return res.status(400).json({ error: "Bestemming en jaar zijn verplicht." });
  }
  const nieuweReis = new Reis(reisCounter++, bestemming, jaar);
  reizen.push(nieuweReis);
  res.status(201).json(nieuweReis.toJSON());
});

router.get("/reis/:reisid", (req: Request, res: Response) => {
  const reis = reizen.find(r => r.id === parseInt(req.params.reisid));
  if (!reis) return res.status(404).json({ error: "Reis niet gevonden." });
  res.json(reis.toJSON());
});

router.post("/reis/:reisid/kost", (req: Request, res: Response) => {
  const reis = reizen.find(r => r.id === parseInt(req.params.reisid));
  if (!reis) return res.status(404).json({ error: "Reis niet gevonden." });

  const { uitgave, prijs } = req.body;
  if (!uitgave || prijs === undefined)
    return res.status(400).json({ error: "Uitgave en prijs zijn verplicht." });

  const nieuweKost = new Kost(uitgave, prijs);
  reis.kosten.push(nieuweKost);
  res.status(201).json(nieuweKost.toJSON());
});

router.get("/reis/:reisid/kosten", (req: Request, res: Response) => {
  const reis = reizen.find(r => r.id === parseInt(req.params.reisid));
  if (!reis) return res.status(404).json({ error: "Reis niet gevonden." });

  const totaal = reis.kosten.reduce((som, kost) => som + kost.prijs, 0);
  res.json({ totaal });
});

export default router;
