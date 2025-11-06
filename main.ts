/* Copyright (c) 2020 MTHS All rights reserved
 *
 * Created by: Ethan Choy
 * Created on: Sep 2025
 * This program uses the bluetooth radios
*/

// variables 
let distance: number = 0

// setup 
radio.setGroup(167)
basic.showIcon(IconNames.Happy)

// forever loop
while (true) {
    // get distance 
    distance = sonar.ping(
        DigitalPin.P8,
        DigitalPin.P12,
        PingUnit.Centimeters
    )
    basic.clearScreen()
    if (distance <= 10) {
        basic.showNumber(distance)
        basic.pause(300)
        radio.sendString('Too close')
        basic.showIcon(IconNames.Happy)
        }
    }
    
    // recive messages
    radio.onReceivedString(function(receivedString: string) {
        basic.clearScreen()
        basic.showString(receivedString)
        basic.showIcon(IconNames.Happy)
    
})
 