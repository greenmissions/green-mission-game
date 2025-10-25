import React, { useState, useEffect } from 'react';
import { Heart, Trophy, Clock, Recycle, Info, PlayCircle, BookOpen, Home } from 'lucide-react';

const GreenMission = () => {
  const [screen, setScreen] = useState('start');
  const [stage, setStage] = useState(1);
  const [hearts, setHearts] = useState(3);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(180);
  const [draggedItem, setDraggedItem] = useState(null);
  const [currentTrash, setCurrentTrash] = useState([]);
  const [completedTrash, setCompletedTrash] = useState([]);

  const trashTypes = {
    1: [
      { id: 1, name: '신문지', type: 'paper', emoji: '📰' },
      { id: 2, name: '음료수캔', type: 'can', emoji: '🥫' },
      { id: 3, name: '종이박스', type: 'paper', emoji: '📦' },
      { id: 4, name: '알루미늄캔', type: 'can', emoji: '🥤' },
    ],
    2: [
      { id: 1, name: '종이컵', type: 'paper', emoji: '🥤' },
      { id: 2, name: '스틸캔', type: 'can', emoji: '🥫' },
      { id: 3, name: '비닐봉투', type: 'plastic', emoji: '🛍️' },
      { id: 4, name: '페트병', type: 'plastic', emoji: '🍾' },
      { id: 5, name: '잡지', type: 'paper', emoji: '📕' },
      { id: 6, name: '음료캔', type: 'can', emoji: '🥤' },
    ],
    3: [
      { id: 1, name: '신문', type: 'paper', emoji: '📰' },
      { id: 2, name: '참치캔', type: 'can', emoji: '🥫' },
      { id: 3, name: '비닐', type: 'plastic', emoji: '🛍️' },
      { id: 4, name: '생수병', type: 'plastic', emoji: '🍾' },
      { id: 5, name: '골판지', type: 'paper', emoji: '📦' },
      { id: 6, name: '맥주캔', type: 'can', emoji: '🍺' },
      { id: 7, name: '유리병', type: 'glass', emoji: '🍷' },
      { id: 8, name: '소주병', type: 'glass', emoji: '🍶' },
    ],
  };

  const bins = {
    1: [
      { type: 'paper', name: '종이', color: 'bg-blue-400', emoji: '📄' },
      { type: 'can', name: '캔', color: 'bg-yellow-400', emoji: '🥫' },
    ],
    2: [
      { type: 'paper', name: '종이', color: 'bg-blue-400', emoji: '📄' },
      { type: 'can', name: '캔', color: 'bg-yellow-400', emoji: '🥫' },
      { type: 'plastic', name: '비닐/플라스틱', color: 'bg-green-400', emoji: '♻️' },
    ],
    3: [
      { type: 'paper', name: '종이', color: 'bg-blue-400', emoji: '📄' },
      { type: 'can', name: '캔', color: 'bg-yellow-400', emoji: '🥫' },
      { type: 'plastic', name: '비닐/플라스틱', color: 'bg-green-400', emoji: '♻️' },
      { type: 'glass', name: '유리병', color: 'bg-purple-400', emoji: '🍾' },
    ],
  };

  const stageTime = { 1: 180, 2: 120, 3: 90 };

  useEffect(() => {
    if (screen === 'game') {
      setCurrentTrash(trashTypes[stage]);
      setCompletedTrash([]);
      setTimeLeft(stageTime[stage]);
    }
  }, [screen, stage]);

  useEffect(() => {
    if (screen === 'game' && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setScreen('fail');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [screen, timeLeft]);

  useEffect(() => {
    if (completedTrash.length === trashTypes[stage].length && screen === 'game') {
      if (stage < 3) {
        setTimeout(() => {
          setStage(stage + 1);
          setHearts(3);
        }, 1000);
      } else {
        setTimeout(() => setScreen('ending'), 1000);
      }
    }
  }, [completedTrash, stage, screen]);

  const handleDrop = (binType) => {
    if (draggedItem && draggedItem.type === binType) {
      setScore(score + 100);
      setCompletedTrash([...completedTrash, draggedItem.id]);
    } else if (draggedItem) {
      const newHearts = hearts - 1;
      setHearts(newHearts);
      if (newHearts <= 0) {
        setScreen('fail');
      }
    }
    setDraggedItem(null);
  };

  const resetGame = () => {
    setStage(1);
    setHearts(3);
    setScore(0);
    setCompletedTrash([]);
    setScreen('game');
  };

  const StartScreen = () => (
    <div className="min-h-screen bg-gradient-to-b from-green-300 to-blue-300 flex flex-col items-center justify-center p-8">
      <div className="text-center mb-12">
        <Recycle className="w-24 h-24 mx-auto mb-4 text-green-700 animate-bounce" />
        <h1 className="text-6xl font-bold text-white mb-2 drop-shadow-lg">Green Mission</h1>
        <p className="text-xl text-green-800">지구를 지키는 분리수거 게임</p>
      </div>
      <div className="space-y-4 w-full max-w-md">
        <button
          onClick={() => setScreen('game')}
          className="w-full bg-green-600 hover:bg-green-700 text-white py-4 px-8 rounded-lg text-xl font-semibold flex items-center justify-center gap-2 transition-all shadow-lg"
        >
          <PlayCircle className="w-6 h-6" />
          게임 시작
        </button>
        <button
          onClick={() => setScreen('howto')}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 px-8 rounded-lg text-xl font-semibold flex items-center justify-center gap-2 transition-all shadow-lg"
        >
          <BookOpen className="w-6 h-6" />
          게임 방법
        </button>
        <button
          onClick={() => setScreen('info')}
          className="w-full bg-yellow-600 hover:bg-yellow-700 text-white py-4 px-8 rounded-lg text-xl font-semibold flex items-center justify-center gap-2 transition-all shadow-lg"
        >
          <Info className="w-6 h-6" />
          환경에 대해 알아보기
        </button>
      </div>
    </div>
  );

  const GameScreen = () => (
    <div className="min-h-screen bg-gradient-to-b from-sky-200 to-green-200 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <div className="flex gap-2">
              {[...Array(3)].map((_, i) => (
                <Heart
                  key={i}
                  className={`w-8 h-8 ${i < hearts ? 'fill-red-500 text-red-500' : 'text-gray-300'}`}
                />
              ))}
            </div>
            <div className="text-2xl font-bold text-green-700">Stage {stage}</div>
            <div className="flex items-center gap-2 text-xl font-bold">
              <Clock className="w-6 h-6 text-blue-600" />
              {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}
            </div>
            <div className="flex items-center gap-2 text-xl font-bold text-yellow-600">
              <Trophy className="w-6 h-6" />
              {score}점
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
          <h3 className="text-2xl font-bold mb-4 text-center text-gray-800">쓰레기를 드래그해서 알맞은 통에 넣으세요!</h3>
          <div className="flex flex-wrap gap-4 justify-center min-h-32">
            {currentTrash
              .filter((trash) => !completedTrash.includes(trash.id))
              .map((trash) => (
                <div
                  key={trash.id}
                  draggable
                  onDragStart={() => setDraggedItem(trash)}
                  className="bg-gray-100 border-2 border-gray-300 rounded-lg p-4 cursor-move hover:shadow-lg transition-all"
                >
                  <div className="text-5xl mb-2">{trash.emoji}</div>
                  <div className="text-sm font-semibold text-gray-700">{trash.name}</div>
                </div>
              ))}
          </div>
        </div>

        <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${bins[stage].length}, 1fr)` }}>
          {bins[stage].map((bin) => (
            <div
              key={bin.type}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => handleDrop(bin.type)}
              className={`${bin.color} rounded-lg p-8 min-h-48 flex flex-col items-center justify-center shadow-lg border-4 border-gray-700 transition-all hover:scale-105`}
            >
              <div className="text-6xl mb-3">{bin.emoji}</div>
              <div className="text-xl font-bold text-white">{bin.name}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const HowToScreen = () => (
    <div className="min-h-screen bg-gradient-to-b from-blue-300 to-green-300 flex flex-col items-center justify-center p-8">
      <div className="bg-white rounded-lg shadow-xl p-8 max-w-2xl">
        <h2 className="text-4xl font-bold mb-6 text-green-700 text-center">게임 방법</h2>
        <div className="space-y-4 text-lg text-gray-700">
          <p>🎮 <strong>게임 목표:</strong> 쓰레기를 올바른 분리수거통에 넣어 지구를 지키세요!</p>
          <p>🖱️ <strong>조작 방법:</strong> 쓰레기를 클릭하고 드래그하여 알맞은 통에 넣으세요.</p>
          <p>⭐ <strong>점수:</strong> 올바르게 분리수거하면 100점씩 획득합니다.</p>
          <p>❤️ <strong>생명:</strong> 잘못 버리면 하트가 하나씩 줄어듭니다. 하트가 모두 없어지면 실패!</p>
          <p>⏱️ <strong>시간 제한:</strong> 각 단계마다 제한 시간 내에 모든 쓰레기를 분리수거해야 합니다.</p>
          <p>🎯 <strong>단계:</strong> 총 3단계로 구성되며, 단계가 올라갈수록 어려워집니다!</p>
        </div>
        <button
          onClick={() => setScreen('game')}
          className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-lg text-xl font-semibold mt-8 transition-all"
        >
          게임 시작하기
        </button>
        <button
          onClick={() => setScreen('start')}
          className="w-full bg-gray-600 hover:bg-gray-700 text-white py-3 px-6 rounded-lg text-xl font-semibold mt-4 transition-all"
        >
          메인으로 돌아가기
        </button>
      </div>
    </div>
  );

  const InfoScreen = () => (
    <div className="min-h-screen bg-gradient-to-b from-green-300 to-blue-300 flex flex-col items-center justify-center p-8">
      <div className="bg-white rounded-lg shadow-xl p-8 max-w-2xl">
        <h2 className="text-4xl font-bold mb-6 text-green-700 text-center">환경 보호와 분리수거</h2>
        <div className="space-y-4 text-lg text-gray-700">
          <p>🌍 <strong>왜 분리수거가 중요할까요?</strong></p>
          <p>올바른 분리수거는 자원을 재활용하여 환경 오염을 줄이고 지구 온난화를 막는 데 도움을 줍니다.</p>
          <p>♻️ <strong>분리수거 기본 원칙:</strong></p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li><strong>종이류:</strong> 신문, 책, 박스 등 (비닐 코팅된 종이는 제외)</li>
            <li><strong>캔류:</strong> 음료수캔, 통조림캔 등 (내용물을 비우고 헹구기)</li>
            <li><strong>플라스틱:</strong> 페트병, 비닐봉투 등 (라벨 제거 후 배출)</li>
            <li><strong>유리병:</strong> 소주병, 맥주병 등 (뚜껑 분리 후 배출)</li>
          </ul>
          <p>🌱 <strong>작은 실천이 큰 변화를 만듭니다!</strong></p>
          <p>우리 모두의 노력으로 깨끗한 지구를 만들어요.</p>
        </div>
        <button
          onClick={() => setScreen('start')}
          className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-lg text-xl font-semibold mt-8 transition-all"
        >
          메인으로 돌아가기
        </button>
      </div>
    </div>
  );

  const FailScreen = () => (
    <div className="min-h-screen bg-gradient-to-b from-red-300 to-orange-300 flex flex-col items-center justify-center p-8">
      <div className="bg-white rounded-lg shadow-xl p-8 max-w-2xl text-center">
        <div className="text-6xl mb-6">😢</div>
        <h2 className="text-4xl font-bold mb-6 text-red-600">게임 오버!</h2>
        <p className="text-xl text-gray-700 mb-4">
          잘못된 분리배출로 환경에 미친 영향에 대해 알아보세요!
        </p>
        <p className="text-lg text-gray-600 mb-8">
          올바른 분리수거는 지구를 지키는 첫걸음입니다. 다시 도전해보세요!
        </p>
        <div className="text-2xl font-bold text-yellow-600 mb-8">최종 점수: {score}점</div>
        <button
          onClick={resetGame}
          className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-lg text-xl font-semibold mb-4 transition-all"
        >
          다시 도전하기
        </button>
        <button
          onClick={() => setScreen('start')}
          className="w-full bg-gray-600 hover:bg-gray-700 text-white py-3 px-6 rounded-lg text-xl font-semibold transition-all flex items-center justify-center gap-2"
        >
          <Home className="w-6 h-6" />
          메인으로
        </button>
      </div>
    </div>
  );

  const EndingScreen = () => {
    const tempReduction = (score / 1000).toFixed(1);
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-300 to-blue-300 flex flex-col items-center justify-center p-8">
        <div className="bg-white rounded-lg shadow-xl p-8 max-w-2xl text-center">
          <div className="text-6xl mb-6">🎉</div>
          <h2 className="text-4xl font-bold mb-6 text-green-600">축하합니다!</h2>
          <p className="text-3xl text-gray-700 mb-8">
            지구의 온도가 <span className="text-blue-600 font-bold">{tempReduction}°C</span> 낮아졌어요!
          </p>
          <div className="text-2xl font-bold text-yellow-600 mb-8">최종 점수: {score}점</div>
          <p className="text-lg text-gray-600 mb-8">
            당신의 노력으로 지구가 더 깨끗해졌습니다! 🌍💚
          </p>
          <button
            onClick={() => {
              setStage(1);
              setHearts(3);
              setScore(0);
              setScreen('start');
            }}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-lg text-xl font-semibold transition-all flex items-center justify-center gap-2"
          >
            <Home className="w-6 h-6" />
            메인으로 돌아가기
          </button>
        </div>
      </div>
    );
  };

  return (
    <div>
      {screen === 'start' && <StartScreen />}
      {screen === 'game' && <GameScreen />}
      {screen === 'howto' && <HowToScreen />}
      {screen === 'info' && <InfoScreen />}
      {screen === 'fail' && <FailScreen />}
      {screen === 'ending' && <EndingScreen />}
    </div>
  );
};

export default GreenMission;