import React, { useState } from 'react';

export default function PercentCalculator() {
  // 1. 전체값에서 일정 비율에 해당하는 값 계산
  const [calc1, setCalc1] = useState({ total: '', percent: '' });
  const result1 = calc1.total && calc1.percent 
    ? (parseFloat(calc1.total) * parseFloat(calc1.percent) / 100).toFixed(2).replace(/\.?0+$/, '')
    : '';

  // 2. 전체값의 일정 값에 해당하는 비율 계산
  const [calc2, setCalc2] = useState({ total: '', part: '' });
  const result2 = calc2.total && calc2.part && parseFloat(calc2.total) !== 0
    ? (parseFloat(calc2.part) / parseFloat(calc2.total) * 100).toFixed(2).replace(/\.?0+$/, '')
    : '';

  // 3. 기준값이 변경값으로 변화시 증가/감소 계산
  const [calc3, setCalc3] = useState({ base: '', changed: '' });
  const result3Value = calc3.base && calc3.changed && parseFloat(calc3.base) !== 0
    ? ((parseFloat(calc3.changed) - parseFloat(calc3.base)) / parseFloat(calc3.base) * 100).toFixed(2).replace(/\.?0+$/, '')
    : '';
  const result3Label = result3Value 
    ? (parseFloat(result3Value) >= 0 ? '증가값' : '감소값')
    : '변화값';
  const result3Display = result3Value 
    ? (parseFloat(result3Value) >= 0 ? result3Value : Math.abs(parseFloat(result3Value)))
    : '';

  // 4. 기준값에서 일정 비율로 증가/감소한 결과 계산
  const [calc4, setCalc4] = useState({ base: '', percent: '', mode: '증가' });
  const result4 = calc4.base && calc4.percent
    ? calc4.mode === '증가'
      ? (parseFloat(calc4.base) * (1 + parseFloat(calc4.percent) / 100)).toFixed(2).replace(/\.?0+$/, '')
      : (parseFloat(calc4.base) * (1 - parseFloat(calc4.percent) / 100)).toFixed(2).replace(/\.?0+$/, '')
    : '';

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
      fontFamily: "'Pretendard', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      padding: '40px 20px',
    }}>
      <style>{`
        @import url('https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css');
        
        * {
          box-sizing: border-box;
        }
        
        input[type="number"]::-webkit-inner-spin-button,
        input[type="number"]::-webkit-outer-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }
        input[type="number"] {
          -moz-appearance: textfield;
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.02); }
        }
      `}</style>
      
      <div style={{
        maxWidth: '800px',
        margin: '0 auto',
      }}>
        <header style={{
          textAlign: 'center',
          marginBottom: '48px',
          animation: 'fadeInUp 0.6s ease-out',
        }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '64px',
            height: '64px',
            background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
            borderRadius: '16px',
            marginBottom: '16px',
            boxShadow: '0 8px 32px rgba(99, 102, 241, 0.3)',
          }}>
            <span style={{ fontSize: '28px' }}>%</span>
          </div>
          <h1 style={{
            fontSize: '32px',
            fontWeight: '700',
            color: '#1e293b',
            margin: '0 0 8px 0',
            letterSpacing: '-0.5px',
          }}>퍼센트 계산기</h1>
          <p style={{
            fontSize: '16px',
            color: '#64748b',
            margin: 0,
          }}>필요한 퍼센트 계산을 빠르고 정확하게</p>
        </header>

        {/* 계산기 1 */}
        <section style={{
          background: '#ffffff',
          borderRadius: '20px',
          padding: '28px',
          marginBottom: '20px',
          boxShadow: '0 4px 24px rgba(0, 0, 0, 0.06)',
          border: '1px solid rgba(0, 0, 0, 0.04)',
          animation: 'fadeInUp 0.6s ease-out 0.1s both',
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            marginBottom: '20px',
          }}>
            <div style={{
              width: '36px',
              height: '36px',
              background: 'linear-gradient(135deg, #ec4899 0%, #f43f5e 100%)',
              borderRadius: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontWeight: '600',
              fontSize: '14px',
            }}>1</div>
            <p style={{
              margin: 0,
              fontSize: '15px',
              color: '#475569',
              fontWeight: '500',
            }}>전체값에서 일정 비율에 해당하는 값을 계산합니다.</p>
          </div>
          
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            flexWrap: 'wrap',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input
                type="number"
                placeholder="전체값"
                value={calc1.total}
                onChange={(e) => setCalc1({ ...calc1, total: e.target.value })}
                style={{
                  width: '120px',
                  padding: '14px 16px',
                  border: '2px solid #e2e8f0',
                  borderRadius: '12px',
                  fontSize: '16px',
                  fontWeight: '600',
                  color: '#1e293b',
                  outline: 'none',
                  transition: 'border-color 0.2s, box-shadow 0.2s',
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#ec4899';
                  e.target.style.boxShadow = '0 0 0 4px rgba(236, 72, 153, 0.1)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#e2e8f0';
                  e.target.style.boxShadow = 'none';
                }}
              />
              <span style={{ color: '#94a3b8', fontWeight: '500' }}>의</span>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input
                type="number"
                placeholder="비율값"
                value={calc1.percent}
                onChange={(e) => setCalc1({ ...calc1, percent: e.target.value })}
                style={{
                  width: '120px',
                  padding: '14px 16px',
                  border: '2px solid #e2e8f0',
                  borderRadius: '12px',
                  fontSize: '16px',
                  fontWeight: '600',
                  color: '#1e293b',
                  outline: 'none',
                  transition: 'border-color 0.2s, box-shadow 0.2s',
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#ec4899';
                  e.target.style.boxShadow = '0 0 0 4px rgba(236, 72, 153, 0.1)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#e2e8f0';
                  e.target.style.boxShadow = 'none';
                }}
              />
              <span style={{ color: '#94a3b8', fontWeight: '500' }}>% 는</span>
            </div>
            
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              background: result1 ? 'linear-gradient(135deg, #fdf2f8 0%, #fce7f3 100%)' : '#f8fafc',
              padding: '14px 20px',
              borderRadius: '12px',
              border: result1 ? '2px solid #ec4899' : '2px solid #e2e8f0',
              transition: 'all 0.3s',
            }}>
              <span style={{
                fontSize: '16px',
                fontWeight: '700',
                color: result1 ? '#be185d' : '#94a3b8',
                minWidth: '60px',
              }}>{result1 || '일부값'}</span>
              <span style={{ color: '#94a3b8', fontWeight: '500' }}>입니다.</span>
            </div>
          </div>
        </section>

        {/* 계산기 2 */}
        <section style={{
          background: '#ffffff',
          borderRadius: '20px',
          padding: '28px',
          marginBottom: '20px',
          boxShadow: '0 4px 24px rgba(0, 0, 0, 0.06)',
          border: '1px solid rgba(0, 0, 0, 0.04)',
          animation: 'fadeInUp 0.6s ease-out 0.2s both',
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            marginBottom: '20px',
          }}>
            <div style={{
              width: '36px',
              height: '36px',
              background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
              borderRadius: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontWeight: '600',
              fontSize: '14px',
            }}>2</div>
            <p style={{
              margin: 0,
              fontSize: '15px',
              color: '#475569',
              fontWeight: '500',
            }}>전체값의 일정 값에 해당하는 비율을 계산합니다.</p>
          </div>
          
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            flexWrap: 'wrap',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input
                type="number"
                placeholder="전체값"
                value={calc2.total}
                onChange={(e) => setCalc2({ ...calc2, total: e.target.value })}
                style={{
                  width: '120px',
                  padding: '14px 16px',
                  border: '2px solid #e2e8f0',
                  borderRadius: '12px',
                  fontSize: '16px',
                  fontWeight: '600',
                  color: '#1e293b',
                  outline: 'none',
                  transition: 'border-color 0.2s, box-shadow 0.2s',
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#8b5cf6';
                  e.target.style.boxShadow = '0 0 0 4px rgba(139, 92, 246, 0.1)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#e2e8f0';
                  e.target.style.boxShadow = 'none';
                }}
              />
              <span style={{ color: '#94a3b8', fontWeight: '500' }}>에서</span>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input
                type="number"
                placeholder="일부값"
                value={calc2.part}
                onChange={(e) => setCalc2({ ...calc2, part: e.target.value })}
                style={{
                  width: '120px',
                  padding: '14px 16px',
                  border: '2px solid #e2e8f0',
                  borderRadius: '12px',
                  fontSize: '16px',
                  fontWeight: '600',
                  color: '#1e293b',
                  outline: 'none',
                  transition: 'border-color 0.2s, box-shadow 0.2s',
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#8b5cf6';
                  e.target.style.boxShadow = '0 0 0 4px rgba(139, 92, 246, 0.1)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#e2e8f0';
                  e.target.style.boxShadow = 'none';
                }}
              />
              <span style={{ color: '#94a3b8', fontWeight: '500' }}>은(는)</span>
            </div>
            
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              background: result2 ? 'linear-gradient(135deg, #f5f3ff 0%, #ede9fe 100%)' : '#f8fafc',
              padding: '14px 20px',
              borderRadius: '12px',
              border: result2 ? '2px solid #8b5cf6' : '2px solid #e2e8f0',
              transition: 'all 0.3s',
            }}>
              <span style={{
                fontSize: '16px',
                fontWeight: '700',
                color: result2 ? '#6d28d9' : '#94a3b8',
                minWidth: '60px',
              }}>{result2 || '비율값'}</span>
              <span style={{ color: '#94a3b8', fontWeight: '500' }}>% 입니다.</span>
            </div>
          </div>
        </section>

        {/* 계산기 3 */}
        <section style={{
          background: '#ffffff',
          borderRadius: '20px',
          padding: '28px',
          marginBottom: '20px',
          boxShadow: '0 4px 24px rgba(0, 0, 0, 0.06)',
          border: '1px solid rgba(0, 0, 0, 0.04)',
          animation: 'fadeInUp 0.6s ease-out 0.3s both',
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            marginBottom: '20px',
          }}>
            <div style={{
              width: '36px',
              height: '36px',
              background: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
              borderRadius: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontWeight: '600',
              fontSize: '14px',
            }}>3</div>
            <p style={{
              margin: 0,
              fontSize: '15px',
              color: '#475569',
              fontWeight: '500',
            }}>기준값이 변경값으로 변화시 얼만큼 증가/감소했는지 계산합니다.</p>
          </div>
          
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            flexWrap: 'wrap',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input
                type="number"
                placeholder="기준값"
                value={calc3.base}
                onChange={(e) => setCalc3({ ...calc3, base: e.target.value })}
                style={{
                  width: '120px',
                  padding: '14px 16px',
                  border: '2px solid #e2e8f0',
                  borderRadius: '12px',
                  fontSize: '16px',
                  fontWeight: '600',
                  color: '#1e293b',
                  outline: 'none',
                  transition: 'border-color 0.2s, box-shadow 0.2s',
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#06b6d4';
                  e.target.style.boxShadow = '0 0 0 4px rgba(6, 182, 212, 0.1)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#e2e8f0';
                  e.target.style.boxShadow = 'none';
                }}
              />
              <span style={{ color: '#94a3b8', fontWeight: '500' }}>이(가)</span>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input
                type="number"
                placeholder="변경값"
                value={calc3.changed}
                onChange={(e) => setCalc3({ ...calc3, changed: e.target.value })}
                style={{
                  width: '120px',
                  padding: '14px 16px',
                  border: '2px solid #e2e8f0',
                  borderRadius: '12px',
                  fontSize: '16px',
                  fontWeight: '600',
                  color: '#1e293b',
                  outline: 'none',
                  transition: 'border-color 0.2s, box-shadow 0.2s',
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#06b6d4';
                  e.target.style.boxShadow = '0 0 0 4px rgba(6, 182, 212, 0.1)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#e2e8f0';
                  e.target.style.boxShadow = 'none';
                }}
              />
              <span style={{ color: '#94a3b8', fontWeight: '500' }}>로 바뀌면</span>
            </div>
            
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              background: result3Display ? 'linear-gradient(135deg, #ecfeff 0%, #cffafe 100%)' : '#f8fafc',
              padding: '14px 20px',
              borderRadius: '12px',
              border: result3Display ? '2px solid #06b6d4' : '2px solid #e2e8f0',
              transition: 'all 0.3s',
            }}>
              <span style={{
                fontSize: '12px',
                fontWeight: '600',
                color: result3Value && parseFloat(result3Value) >= 0 ? '#059669' : '#dc2626',
                background: result3Value ? (parseFloat(result3Value) >= 0 ? '#d1fae5' : '#fee2e2') : 'transparent',
                padding: result3Value ? '2px 8px' : '0',
                borderRadius: '6px',
              }}>{result3Label}</span>
              <span style={{
                fontSize: '16px',
                fontWeight: '700',
                color: result3Display ? '#0891b2' : '#94a3b8',
                minWidth: '40px',
              }}>{result3Display || '0'}</span>
              <span style={{ color: '#94a3b8', fontWeight: '500' }}>% 입니다.</span>
            </div>
          </div>
        </section>

        {/* 계산기 4 */}
        <section style={{
          background: '#ffffff',
          borderRadius: '20px',
          padding: '28px',
          marginBottom: '20px',
          boxShadow: '0 4px 24px rgba(0, 0, 0, 0.06)',
          border: '1px solid rgba(0, 0, 0, 0.04)',
          animation: 'fadeInUp 0.6s ease-out 0.4s both',
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            marginBottom: '20px',
          }}>
            <div style={{
              width: '36px',
              height: '36px',
              background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
              borderRadius: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontWeight: '600',
              fontSize: '14px',
            }}>4</div>
            <p style={{
              margin: 0,
              fontSize: '15px',
              color: '#475569',
              fontWeight: '500',
            }}>기준값에서 일정 비율로 증가/감소한 결과를 계산합니다.</p>
          </div>
          
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            flexWrap: 'wrap',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input
                type="number"
                placeholder="기준값"
                value={calc4.base}
                onChange={(e) => setCalc4({ ...calc4, base: e.target.value })}
                style={{
                  width: '120px',
                  padding: '14px 16px',
                  border: '2px solid #e2e8f0',
                  borderRadius: '12px',
                  fontSize: '16px',
                  fontWeight: '600',
                  color: '#1e293b',
                  outline: 'none',
                  transition: 'border-color 0.2s, box-shadow 0.2s',
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#f59e0b';
                  e.target.style.boxShadow = '0 0 0 4px rgba(245, 158, 11, 0.1)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#e2e8f0';
                  e.target.style.boxShadow = 'none';
                }}
              />
              <span style={{ color: '#94a3b8', fontWeight: '500' }}>이(가)</span>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input
                type="number"
                placeholder="비율값"
                value={calc4.percent}
                onChange={(e) => setCalc4({ ...calc4, percent: e.target.value })}
                style={{
                  width: '100px',
                  padding: '14px 16px',
                  border: '2px solid #e2e8f0',
                  borderRadius: '12px',
                  fontSize: '16px',
                  fontWeight: '600',
                  color: '#1e293b',
                  outline: 'none',
                  transition: 'border-color 0.2s, box-shadow 0.2s',
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#f59e0b';
                  e.target.style.boxShadow = '0 0 0 4px rgba(245, 158, 11, 0.1)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#e2e8f0';
                  e.target.style.boxShadow = 'none';
                }}
              />
              <span style={{ color: '#94a3b8', fontWeight: '500' }}>%</span>
            </div>
            
            <select
              value={calc4.mode}
              onChange={(e) => setCalc4({ ...calc4, mode: e.target.value })}
              style={{
                padding: '14px 16px',
                border: '2px solid #e2e8f0',
                borderRadius: '12px',
                fontSize: '16px',
                fontWeight: '600',
                color: '#1e293b',
                background: '#fff',
                cursor: 'pointer',
                outline: 'none',
              }}
            >
              <option value="증가">증가</option>
              <option value="감소">감소</option>
            </select>
            
            <span style={{ color: '#94a3b8', fontWeight: '500' }}>하면</span>
            
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              background: result4 ? 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)' : '#f8fafc',
              padding: '14px 20px',
              borderRadius: '12px',
              border: result4 ? '2px solid #f59e0b' : '2px solid #e2e8f0',
              transition: 'all 0.3s',
            }}>
              <span style={{
                fontSize: '16px',
                fontWeight: '700',
                color: result4 ? '#b45309' : '#94a3b8',
                minWidth: '60px',
              }}>{result4 || '변경값'}</span>
              <span style={{ color: '#94a3b8', fontWeight: '500' }}>입니다.</span>
            </div>
          </div>
        </section>

        <footer style={{
          textAlign: 'center',
          marginTop: '40px',
          color: '#94a3b8',
          fontSize: '13px',
          animation: 'fadeInUp 0.6s ease-out 0.5s both',
        }}>
          숫자를 입력하면 자동으로 계산됩니다
        </footer>
      </div>
    </div>
  );
}