{
  "version": "2.0.0",
  "timestamp": "2026-12-10T21:50:00.000Z",
  "startPoint": {
    "x": 62.3,
    "y": 133.8,
    "locked": false,
    "headingDeg": 270
  },
  "lines": [
    {
      "id": "lshp-hide",
      "color": "#f28e2b",
      "name": "LEFT_START down under the HIVE to L_HIVE_HIDE",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 60.5,
        "y": 80
      },
      "controlPoints": [],
      "heading": {
        "type": "constant",
        "degrees": 270
      }
    },
    {
      "id": "lshp-park",
      "color": "#76b7b2",
      "name": "L_HIVE_HIDE up out from under the HIVE and across to L_WALL_PARK",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 9.8,
        "y": 118
      },
      "controlPoints": [
        {
          "x": 60.5,
          "y": 112
        },
        {
          "x": 30,
          "y": 118
        }
      ],
      "heading": {
        "type": "constant",
        "degrees": 270
      }
    },
    {
      "id": "link-1",
      "name": "Link (never driven)",
      "color": "#6b7280",
      "kind": "atomic",
      "endPoint": {
        "x": 60.5,
        "y": 80
      },
      "controlPoints": [],
      "heading": {
        "type": "constant",
        "degrees": 270
      }
    },
    {
      "id": "lshp-park-low",
      "color": "#76b7b2",
      "name": "L_HIVE_HIDE out from under the HIVE and across to L_WALL_PARK_LOW",
      "locked": false,
      "waitBeforeMs": 0,
      "waitAfterMs": 0,
      "waitBeforeName": "",
      "waitAfterName": "",
      "kind": "atomic",
      "endPoint": {
        "x": 9.8,
        "y": 96
      },
      "controlPoints": [
        {
          "x": 60,
          "y": 98
        },
        {
          "x": 30,
          "y": 96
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
      "lineId": "lshp-hide"
    },
    {
      "kind": "path",
      "lineId": "lshp-park"
    },
    {
      "kind": "path",
      "lineId": "link-1"
    },
    {
      "kind": "path",
      "lineId": "lshp-park-low"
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
      "LEFT_START": [
        62.3,
        133.8,
        270
      ],
      "L_WALL_PARK": [
        9.8,
        118,
        270
      ],
      "L_WALL_PARK_LOW": [
        9.8,
        96,
        270
      ],
      "L_HIVE_HIDE": [
        60.5,
        80,
        270
      ]
    },
    "pathEnds": {
      "lshp-hide": "L_HIVE_HIDE",
      "lshp-park": "L_WALL_PARK",
      "lshp-park-low": "L_WALL_PARK_LOW"
    },
    "cards": [
      {
        "id": "c-spinup",
        "kind": "action",
        "name": "SpinUp"
      },
      {
        "id": "c-shoot-at",
        "kind": "firstOf",
        "label": "Launches at 7 s: waits on the start spot until then (TIP 1 surely in, LEFT up); set it to the partner's time",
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
        "id": "c-hide",
        "kind": "path",
        "lineId": "lshp-hide",
        "park": false
      },
      {
        "id": "c-park-at",
        "kind": "firstOf",
        "label": "Leaves to park at 24.5 s (parked by about 27 s): sits under the HIVE until then; set it to the partner's time",
        "rows": [
          {
            "afterMs": 24500,
            "matchClock": true,
            "option": "Leaves at",
            "cards": []
          }
        ]
      },
      {
        "id": "c-park-choice",
        "kind": "firstOf",
        "label": "Parks: LEFT (high on the wall; R-RightUnderHive parks RIGHT) or RIGHT (low on the wall; R-RightUnderHive parks LEFT)",
        "rows": [
          {
            "when": [
              "Parks"
            ],
            "label": "LEFT",
            "cards": [
              {
                "id": "c-park",
                "kind": "path",
                "lineId": "lshp-park",
                "park": true
              }
            ]
          },
          {
            "afterMs": 0,
            "label": "RIGHT",
            "cards": [
              {
                "id": "c-park-low",
                "kind": "path",
                "lineId": "lshp-park-low",
                "park": true
              }
            ]
          }
        ],
        "choice": "Parks"
      }
    ],
    "startAt": "LEFT_START",
    "linkPaths": [
      "link-1"
    ],
    "teamSpots": [
      "LEFT_START"
    ],
    "exportName": "Partner-L-Launch-Hide-Park"
  }
}