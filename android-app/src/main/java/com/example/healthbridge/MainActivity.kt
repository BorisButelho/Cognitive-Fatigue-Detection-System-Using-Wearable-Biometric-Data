package com.example.healthbridge

import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.widget.TextView
import androidx.appcompat.app.AppCompatActivity

import okhttp3.MediaType.Companion.toMediaType
import okhttp3.OkHttpClient
import okhttp3.Request
import okhttp3.RequestBody.Companion.toRequestBody

import org.json.JSONObject

import kotlin.random.Random

class MainActivity : AppCompatActivity() {

    private lateinit var statusText: TextView

    private val handler = Handler(Looper.getMainLooper())

    private val client = OkHttpClient()

    private val runnable = object : Runnable {

        override fun run() {

            val heartRate = Random.nextInt(108, 110)
            val stress = Random.nextInt(45, 95)
            val spo2 = Random.nextInt(93, 100)

            statusText.text =
                "Heart Rate: $heartRate\n\n" +
                        "Stress: $stress\n\n" +
                        "SpO2: $spo2%\n\n" +
                        "Sending to Backend..."

            sendData(
                heartRate,
                stress,
                spo2
            )

            handler.postDelayed(this, 5000)
        }
    }

    private fun sendData(
        heartRate: Int,
        stress: Int,
        spo2: Int
    ) {

        Thread {

            try {

                val json = JSONObject()

                json.put("heart_rate", heartRate)
                json.put("stress", stress)
                json.put("spo2", spo2)

                val body = json.toString()
                    .toRequestBody(
                        "application/json".toMediaType()
                    )

                val request = Request.Builder()
                    .url("http://YOUR_IP:5000/update")
                    .post(body)
                    .build()

                client.newCall(request).execute()

            } catch (e: Exception) {

                e.printStackTrace()
            }

        }.start()
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        statusText = TextView(this)
        statusText.textSize = 22f

        setContentView(statusText)

        runnable.run()
    }
}