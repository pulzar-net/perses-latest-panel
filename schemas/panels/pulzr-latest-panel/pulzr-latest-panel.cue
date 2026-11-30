package model

import (
	"github.com/perses/shared/cue/common"
)

kind: "PulzrLatestPanel"
spec: close({
	format?:     common.#format
	formats?: [string]: common.#format
	thresholds?: common.#thresholds
	staleAfter?: number & >0
	labels?: [string]: string
	units?: [string]: string
	notes?: [string]: string
	scale?: close({
		min?:    number
		max?:    number
		target?: number
		band?: [number, number]
		mark?: "bar" | "dot"
		targetSeries?: string
		bandSeries?: [string, string]
		unit?: string
	})
})
