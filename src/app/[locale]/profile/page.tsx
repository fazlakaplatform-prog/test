'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { 
  User, Mail, Calendar, Shield, Loader2, Save, Key, 
  Smartphone, Monitor, Trash2, MapPin, Clock 
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useI18n, useCurrentLocale } from '@/i18n/client'; // تم تغيير الاستيراد

export default function ProfilePage() {
  const router = useRouter();
  const { data: session, status, update } = useSession();
  
  // Fix: Use useI18n with a wrapper to handle scoping and required arguments
  // استخدام 'as any' لتجاوز فحص TypeScript الصارم لمفاتيح الترجمة
  const originalT = useI18n();
  const t = (key: string) => originalT(`profile_page.${key}` as any, { count: 1 });
  
  const locale = useCurrentLocale();
  
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);
  const [userData, setUserData] = useState<any>(null);
  const [sessions, setSessions] = useState<any[]>([]);
  
  const [formData, setFormData] = useState({ name: '' });
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    }
  }, [status, router]);

  useEffect(() => {
    if (session) {
      fetchUserData();
      fetchSessions();
    }
  }, [session]);

  const fetchUserData = async () => {
    try {
      const response = await fetch('/api/profile');
      const data = await response.json();
      setUserData(data);
      setFormData({ name: data.name || '' });
    } catch (error) {
      toast.error(t('errors.fetch_error'));
    } finally {
      setLoading(false);
    }
  };

  const fetchSessions = async () => {
    try {
      const response = await fetch('/api/user/sessions');
      const data = await response.json();
      setSessions(data.sessions || []);
    } catch (error) {
      console.error('Error fetching sessions');
    }
  };

  const updateName = async () => {
    if (!formData.name.trim()) {
      toast.error(t('errors.name_required'));
      return;
    }

    setSaving(true);
    try {
      const response = await fetch('/api/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: formData.name }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      
      toast.success(t('errors.update_success'));
      update();
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setSaving(false);
    }
  };

  const changePassword = async () => {
    if (!passwordData.currentPassword || !passwordData.newPassword) {
      toast.error(t('errors.password_fields_required'));
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error(t('errors.password_mismatch'));
      return;
    }

    setChangingPassword(true);
    try {
      const response = await fetch('/api/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentPassword: passwordData.currentPassword,
          newPassword: passwordData.newPassword,
        }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      
      toast.success(t('errors.password_success'));
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setChangingPassword(false);
    }
  };

  const revokeSession = async (sessionId: string) => {
    try {
      const response = await fetch('/api/user/sessions', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      
      toast.success(t('errors.session_revoke_success'));
      fetchSessions();
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString(locale === 'ar' ? 'ar-SA' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading || status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <Loader2 className="animate-spin text-yellow-500" size={40} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
          {t('title')}
        </h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 text-center shadow-sm">
              {userData?.image ? (
                <img src={userData.image} alt={userData.name} className="w-24 h-24 rounded-full mx-auto mb-4 object-cover ring-4 ring-yellow-500/20"/>
              ) : (
                <div className="w-24 h-24 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-3xl">{userData?.name?.[0] || 'U'}</span>
                </div>
              )}
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">{userData?.name}</h2>
              <p className="text-gray-500 dark:text-gray-400 text-sm">{userData?.email}</p>
              
              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
                  <Mail size={16} /><span>{userData?.email}</span>
                </div>
                <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
                  <Calendar size={16} /><span>{t('member_since')} {new Date(userData?.createdAt).toLocaleDateString('ar-SA')}</span>
                </div>
                {userData?.role === 'ADMIN' && (
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 rounded-full text-sm">
                    <Shield size={14} /> {t('admin_badge')}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Settings */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Active Sessions Section */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Smartphone size={20} className="text-yellow-500" />
                {t('active_sessions')}
              </h3>
              
              <div className="space-y-3">
                {sessions.map((s) => (
                  <div 
                    key={s.id} 
                    className={`p-4 rounded-xl border ${s.isCurrent ? 'bg-yellow-50 dark:bg-yellow-900/10 border-yellow-200 dark:border-yellow-800' : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700'}`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-white dark:bg-slate-800 rounded-lg shadow-sm">
                          <Monitor size={20} className="text-gray-600" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="font-medium text-gray-900 dark:text-white text-sm">
                              {s.userAgent}
                            </p>
                            {s.isCurrent && (
                              <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full">
                                {t('current_device')}
                              </span>
                            )}
                          </div>
                          
                          <div className="flex items-center gap-4 mt-1.5 text-xs text-gray-500">
                            <span className="flex items-center gap-1">
                               <MapPin size={12} className="text-red-500"/> 
                               {s.city ? `${s.city}، ` : ''}{s.country || t('unknown_location')}
                            </span>
                            <span className="flex items-center gap-1"><Clock size={12}/> {formatDate(s.lastAccessed)}</span>
                          </div>
                        </div>
                      </div>

                      {!s.isCurrent && (
                        <button 
                          onClick={() => revokeSession(s.id)}
                          className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                          title={t('logout_device_title')}
                        >
                          <Trash2 size={18} />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Name Update */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <User size={20} /> {t('edit_name_title')}
              </h3>
              <div className="flex gap-4">
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="flex-1 px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-yellow-500 outline-none"
                />
                <button
                  onClick={updateName}
                  disabled={saving}
                  className="px-6 py-3 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white rounded-xl font-semibold hover:from-yellow-600 hover:to-yellow-700 transition-all disabled:opacity-50 flex items-center gap-2"
                >
                  {saving ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />}
                  {t('save')}
                </button>
              </div>
            </div>

            {/* Password Change */}
            {userData?.password !== null && (
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <Key size={20} /> {t('change_password_title')}
                </h3>
                <div className="space-y-4">
                  <input
                    type="password"
                    placeholder={t('current_password')}
                    value={passwordData.currentPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-yellow-500 outline-none"
                  />
                  <input
                    type="password"
                    placeholder={t('new_password')}
                    value={passwordData.newPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-yellow-500 outline-none"
                  />
                  <input
                    type="password"
                    placeholder={t('confirm_new_password')}
                    value={passwordData.confirmPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-yellow-500 outline-none"
                  />
                  <button
                    onClick={changePassword}
                    disabled={changingPassword}
                    className="w-full py-3 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 rounded-xl font-semibold hover:bg-gray-800 dark:hover:bg-gray-200 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {changingPassword ? <Loader2 className="animate-spin" size={18} /> : <><Key size={18} /> {t('change_password_btn')}</>}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}