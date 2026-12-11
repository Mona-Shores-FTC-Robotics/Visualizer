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
      "id": "lll-out",
      "color": "#f28e2b",
      "name": "LONG_LAUNCH_START over to LONG_LAUNCH_FAR, by the LOADING ZONE",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 17.0,
        "y": 125.0
      },
      "controlPoints": [
        {
          "x": 26,
          "y": 133
        }
      ],
      "heading": {
        "type": "constant",
        "degrees": 270
      }
    },
    {
      "id": "lll-park",
      "color": "#76b7b2",
      "name": "LONG_LAUNCH_FAR down to PARTNER_ZONE_PARK",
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
      "controlPoints": [],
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
      "lineId": "lll-out"
    },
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
      "LONG_LAUNCH_FAR": [
        17.0,
        125.0,
        270
      ],
      "PARTNER_ZONE_PARK": [
        12.1,
        118,
        270
      ]
    },
    "pathEnds": {
      "lll-out": "LONG_LAUNCH_FAR",
      "lll-park": "PARTNER_ZONE_PARK"
    },
    "cards": [
      {
        "id": "c-spinup",
        "kind": "action",
        "name": "SpinUp"
      },
      {
        "id": "c-out",
        "kind": "path",
        "lineId": "lll-out",
        "park": false
      },
      {
        "id": "c-launch-at",
        "kind": "firstOf",
        "label": "Launches at 7 s: a long shot at LEFT from LONG_LAUNCH_FAR, by the LOADING ZONE, once TIP 1 has brought LEFT up and well clear of our Autos at the SCORING FLOWER; set it to the partner's time",
        "rows": [
          {
            "afterMs": 7000,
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