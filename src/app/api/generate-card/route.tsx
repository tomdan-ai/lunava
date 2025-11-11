import { ImageResponse } from 'next/og';
import { NextRequest } from 'next/server';

export const runtime = 'edge';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const username = searchParams.get('username');
    
    if (!username) {
      return new Response('Username parameter is required', { status: 400 });
    }

    // Get API key from environment
    const apiKey = process.env.NEYNAR_API_KEY;
    if (!apiKey) {
      return new Response('Neynar API key not configured', { status: 500 });
    }

    // Make direct HTTP request to Neynar API
    const neynarResponse = await fetch(
      `https://api.neynar.com/v2/farcaster/user/search?q=${encodeURIComponent(username)}&limit=1`,
      {
        headers: {
          'x-api-key': apiKey,
        },
      }
    );

    if (!neynarResponse.ok) {
      console.error('Neynar API error:', neynarResponse.statusText);
      return new Response('Failed to fetch user data', { status: neynarResponse.status });
    }

    const userData = await neynarResponse.json();
    const user = userData.result?.users?.[0];
    
    if (!user) {
      return new Response('User not found', { status: 404 });
    }

    const formatNumber = (num: number) => {
      if (num >= 1000000) {
        return `${(num / 1000000).toFixed(1)}M`;
      }
      if (num >= 1000) {
        return `${(num / 1000).toFixed(1)}K`;
      }
      return num.toString();
    };

    return new ImageResponse(
      (
        <div
          style={{
            height: '100%',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            fontFamily: 'serif',
            background: '#f5f1eb',
            padding: '40px',
          }}
        >
          {/* Watermark background */}
          <img
            src={user.pfp_url}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              opacity: 0.06,
              filter: 'blur(8px) grayscale(100%)',
            }}
          />

          {/* Main certificate container */}
          <div
            style={{
              position: 'relative',
              zIndex: 10,
              width: '700px',
              background: '#faf8f3',
              border: '20px solid #d4af37',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.6)',
              padding: '60px 50px',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            {/* Inner decorative border */}
            <div
              style={{
                position: 'absolute',
                inset: '24px',
                border: '2px solid #d4af37',
                pointerEvents: 'none',
              }}
            />

            {/* Top ornament */}
            <div
              style={{
                fontSize: '28px',
                color: '#8b7355',
                marginBottom: '20px',
                letterSpacing: '8px',
              }}
            >
              ✦ ✦ ✦
            </div>

            {/* Title */}
            <div
              style={{
                fontSize: '32px',
                fontWeight: 'bold',
                color: '#2d5016',
                textTransform: 'uppercase',
                letterSpacing: '3px',
                marginBottom: '8px',
              }}
            >
              Certificate of Profile
            </div>

            {/* Subtitle */}
            <div
              style={{
                fontSize: '16px',
                color: '#6b5d52',
                letterSpacing: '2px',
                marginBottom: '32px',
                fontStyle: 'italic',
              }}
            >
              Farcaster Identity
            </div>

            {/* Divider line */}
            <div
              style={{
                width: '80%',
                height: '2px',
                background: 'linear-gradient(90deg, transparent, #8b7355, transparent)',
                marginBottom: '36px',
              }}
            />

            {/* Profile image in circular frame */}
            <div
              style={{
                width: '140px',
                height: '140px',
                borderRadius: '50%',
                border: '6px solid #8b7355',
                background: '#e8ddd2',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '32px',
                boxShadow: '0 8px 16px rgba(0, 0, 0, 0.2), inset 0 2px 4px rgba(0, 0, 0, 0.1)',
                overflow: 'hidden',
              }}
            >
              <img
                src={user.pfp_url}
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '50%',
                  objectFit: 'cover',
                }}
              />
            </div>

            {/* Name */}
            <div
              style={{
                fontSize: '42px',
                fontWeight: 'bold',
                color: '#1a1a1a',
                marginBottom: '6px',
                letterSpacing: '1px',
              }}
            >
              {user.display_name || user.username}
            </div>

            {/* Username */}
            <div
              style={{
                fontSize: '24px',
                color: '#2d5016',
                marginBottom: '24px',
                letterSpacing: '2px',
              }}
            >
              @{user.username}
            </div>

            {/* FID Badge */}
            <div
              style={{
                background: '#e8ddd2',
                border: '2px solid #8b7355',
                borderRadius: '6px',
                padding: '8px 24px',
                fontSize: '18px',
                color: '#6b5d52',
                marginBottom: '28px',
                letterSpacing: '1px',
                fontWeight: '600',
              }}
            >
              FID #{user.fid}
            </div>

            {/* Bio */}
            {user.profile?.bio?.text && (
              <div
                style={{
                  fontSize: '18px',
                  color: '#6b5d52',
                  lineHeight: '1.6',
                  marginBottom: '32px',
                  fontStyle: 'italic',
                  maxWidth: '500px',
                }}
              >
                "{user.profile.bio.text.length > 100 
                  ? user.profile.bio.text.substring(0, 100) + '...' 
                  : user.profile.bio.text}"
              </div>
            )}

            {/* Stats section */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-around',
                width: '100%',
                padding: '24px 0',
                borderTop: '1px solid #8b7355',
                borderBottom: '1px solid #8b7355',
                marginBottom: '28px',
                gap: '40px',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div
                  style={{
                    fontSize: '36px',
                    fontWeight: 'bold',
                    color: '#1a1a1a',
                    marginBottom: '6px',
                  }}
                >
                  {formatNumber(user.follower_count || 0)}
                </div>
                <div
                  style={{
                    fontSize: '14px',
                    color: '#6b5d52',
                    textTransform: 'uppercase',
                    letterSpacing: '2px',
                    fontWeight: '600',
                  }}
                >
                  Followers
                </div>
              </div>
              {user.following_count && (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div
                    style={{
                      fontSize: '36px',
                      fontWeight: 'bold',
                      color: '#1a1a1a',
                      marginBottom: '6px',
                    }}
                  >
                    {formatNumber(user.following_count)}
                  </div>
                  <div
                    style={{
                      fontSize: '14px',
                      color: '#6b5d52',
                      textTransform: 'uppercase',
                      letterSpacing: '2px',
                      fontWeight: '600',
                    }}
                  >
                    Following
                  </div>
                </div>
              )}
            </div>

            {/* Verified badges */}
            {user.verified_addresses && (
              <div
                style={{
                  display: 'flex',
                  gap: '16px',
                  justifyContent: 'center',
                  marginBottom: '28px',
                  flexWrap: 'wrap',
                }}
              >
                {user.verified_addresses.eth_addresses && user.verified_addresses.eth_addresses.length > 0 && (
                  <div
                    style={{
                      background: '#e8ddd2',
                      border: '2px solid #8b7355',
                      color: '#1a1a1a',
                      padding: '8px 20px',
                      borderRadius: '20px',
                      fontSize: '14px',
                      fontWeight: '600',
                      letterSpacing: '1px',
                    }}
                  >
                    ✓ ETH
                  </div>
                )}
                {user.verified_addresses.sol_addresses && user.verified_addresses.sol_addresses.length > 0 && (
                  <div
                    style={{
                      background: '#e8ddd2',
                      border: '2px solid #8b7355',
                      color: '#1a1a1a',
                      padding: '8px 20px',
                      borderRadius: '20px',
                      fontSize: '14px',
                      fontWeight: '600',
                      letterSpacing: '1px',
                    }}
                  >
                    ✓ SOL
                  </div>
                )}
              </div>
            )}

            {/* Bottom ornament */}
            <div
              style={{
                fontSize: '28px',
                color: '#8b7355',
                letterSpacing: '8px',
              }}
            >
              ✦ ✦ ✦
            </div>
          </div>
        </div>
      ),
      {
        width: 800,
        height: 1000,
      }
    );
  } catch (e: any) {
    console.error('Error generating card image:', e);
    return new Response(`Failed to generate image: ${e.message}`, {
      status: 500,
    });
  }
}