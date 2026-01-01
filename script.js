// script.js
import { database } from './firebase-config.js';

const localVideo = document.getElementById('localVideo');
const remoteVideo = document.getElementById('remoteVideo');
const startScreenShare = document.getElementById('startScreenShare');
const startMic = document.getElementById('startMic');
const videoFile = document.getElementById('videoFile');
const playVideo = document.getElementById('playVideo');
const chatInput = document.getElementById('chatInput');
const sendChat = document.getElementById('sendChat');
const chatMessages = document.getElementById('chatMessages');

let localStream;
let peerConnection;
const configuration = { iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] };

// WebRTC setup
function createPeerConnection() {
    peerConnection = new RTCPeerConnection(configuration);
    peerConnection.onicecandidate = (event) => {
        if (event.candidate) {
            // Send candidate to remote via Firebase
            database.ref('candidates').push({ candidate: event.candidate });
        }
    };
    peerConnection.ontrack = (event) => {
        remoteVideo.srcObject = event.streams[0];
    };
}

// Screen Share
startScreenShare.addEventListener('click', async () => {
    try {
        localStream = await navigator.mediaDevices.getDisplayMedia({ video: true });
        localVideo.srcObject = localStream;
        createPeerConnection();
        localStream.getTracks().forEach(track => peerConnection.addTrack(track, localStream));
        const offer = await peerConnection.createOffer();
        await peerConnection.setLocalDescription(offer);
        // Send offer via Firebase
        database.ref('offers').set({ offer });
    } catch (err) {
        console.error('Error sharing screen:', err);
    }
});

// Open Mic
startMic.addEventListener('click', async () => {
    try {
        localStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        localVideo.srcObject = localStream;
        createPeerConnection();
        localStream.getTracks().forEach(track => peerConnection.addTrack(track, localStream));
        const offer = await peerConnection.createOffer();
        await peerConnection.setLocalDescription(offer);
        database.ref('offers').set({ offer });
    } catch (err) {
        console.error('Error opening mic:', err);
    }
});

// Play Video
playVideo.addEventListener('click', () => {
    const file = videoFile.files[0];
    if (file) {
        const url = URL.createObjectURL(file);
        localVideo.src = url;
        localVideo.play();
    }
});

// Chat
sendChat.addEventListener('click', () => {
    const message = chatInput.value;
    if (message) {
        database.ref('messages').push({ message, timestamp: Date.now() });
        chatInput.value = '';
    }
});

database.ref('messages').on('child_added', (snapshot) => {
    const data = snapshot.val();
    const msgDiv = document.createElement('div');
    msgDiv.textContent = data.message;
    chatMessages.appendChild(msgDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
});

// Listen for offers (for remote)
database.ref('offers').on('value', (snapshot) => {
    const data = snapshot.val();
    if (data && !peerConnection) {
        createPeerConnection();
        peerConnection.setRemoteDescription(new RTCSessionDescription(data.offer));
        peerConnection.createAnswer().then(answer => {
            peerConnection.setLocalDescription(answer);
            database.ref('answers').set({ answer });
        });
    }
});

// Listen for answers
database.ref('answers').on('value', (snapshot) => {
    const data = snapshot.val();
    if (data) {
        peerConnection.setRemoteDescription(new RTCSessionDescription(data.answer));
    }
});

// Listen for candidates
database.ref('candidates').on('child_added', (snapshot) => {
    const data = snapshot.val();
    peerConnection.addIceCandidate(new RTCIceCandidate(data.candidate));
});