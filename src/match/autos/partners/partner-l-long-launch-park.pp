{
  "version": "2.0.0",
  "timestamp": "2026-12-11T02:15:00.000Z",
  "startPoint": {
    "x": 34.4,
    "y": 133.4,
    "locked": false,
    "headingDeg": 270
  },
  "lines": [
    {
      "id": "lll-park",
      "color": "#76b7b2",
      "name": "LONG_LAUNCH_START down and over to PARTNER_ZONE_PARK",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 12.1,
        "y": 118
      },
      "controlPoints": [
        {
          "x": 34.4,
          "y": 120
        }
      ],
      "heading": {
        "type": "constant",
        "degrees": 270
      }
    }
  ],
  "shapes": [],
  "sequence": [
    {
      "kind": "path",
      "lineId": "lll-park"
    }
  ],
  "fieldPoints": [],
  "robot": {
    "forwardVelocity": 75,
    "strafeVelocity": 65,
    "aVelocity": 3.141592653589793,
    "kFriction": 0.1,
    "rLength": 16.5,
    "rWidth": 16.5,
    "rForward": 0,
    "safetyMargin": 1,
    "maxVelocity": 50,
    "maxAcceleration": 50,
    "maxDeceleration": 50,
    "features": [
      {
        "name": "FLOWER poker",
        "length": 1.5,
        "width": 1.5,
        "forward": 8.5,
        "left": 0,
        "collides": true
      }
    ]
  },
  "activePaths": [],
  "auto": {
    "version": 1,
    "drawnFor": "RED",
    "registry": {
      "actions": [
        "LaunchAll",
        "PickFlower",
        "GardenGather",
        "LaunchOne",
        "SpinUp",
        "LaunchAllAimed",
        "LaunchOneAimed",
        "CatchNectar",
        "CallNectar",
        "PickFlowerLaunch"
      ],
      "conditions": [
        "Empty",
        "IntakeFull",
        "LeftCellUp",
        "RightCellUp",
        "Tip",
        "CameraBlind",
        "CellUp",
        "CellLastSeenUp",
        "Always",
        "NectarIn",
        "SuperPickAll"
      ],
      "events": [
        "Tip"
      ],
      "typicalS": {
        "LaunchAll": 2.5,
        "PickFlower": 4,
        "GardenGather": 3,
        "LaunchOne": 0.5,
        "SpinUp": 0.1,
        "LaunchAllAimed": 2.5
      }
    },
    "points": {
      "LONG_LAUNCH_START": [
        34.4,
        133.4,
        270
      ],
      "PARTNER_ZONE_PARK": [
        12.1,
        118,
        270
      ]
    },
    "pathEnds": {
      "lll-park": "PARTNER_ZONE_PARK"
    },
    "cards": [
      {
        "id": "c-spinup",
        "kind": "action",
        "name": "SpinUp"
      },
      {
        "id": "c-launch-at",
        "kind": "firstOf",
        "label": "Launches at 2 s: a long shot at LEFT from beside the SCORING FLOWER, backed against the scoring-table wall on its alliance-wall side; set it to the partner's time",
        "rows": [
          {
            "afterMs": 2000,
            "matchClock": true,
            "option": "Launches at",
            "cards": []
          }
        ]
      },
      {
        "id": "c-launch",
        "kind": "action",
        "name": "LaunchAllAimed"
      },
      {
        "id": "c-park-at",
        "kind": "firstOf",
        "label": "Leaves to park at 6 s: off the wall by the FLOWER before our Autos reach the SCORING FLOWER (R-Solo and R-LeftUnderHive about 9.4 s); set it to the partner's time",
        "rows": [
          {
            "afterMs": 6000,
            "matchClock": true,
            "option": "Leaves at",
            "cards": []
          }
        ]
      },
      {
        "id": "c-park",
        "kind": "path",
        "lineId": "lll-park",
        "park": true
      }
    ],
    "startAt": "LONG_LAUNCH_START",
    "linkPaths": [],
    "teamSpots": [],
    "exportName": "Partner-L-Long-Launch-Park"
  }
}