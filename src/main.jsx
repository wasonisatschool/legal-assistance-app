import { useState } from 'react'; import { createRoot } from 'react-dom/client'; import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './base.css'; import './site.css'; import { addActions, addFeatures, AppProvider, Guard, Login, NotFound, Register, RouteFocus, SetPassword, Setup, Account, SideNav, SystemAdmin, UsersAdmin } from './kit.jsx';
import { Shell, Home, Guides, Lawyers, LawyerDetail, Cases, CaseNew, CaseDetail, LawyerDesk, LawyerProfile, Support, Ticket, AdminHome, AdminLawyers } from './pages.jsx';
addActions({ 'lawyer.verified': '通過律師審核', 'lawyer.rejected': '退回律師申請' }); addFeatures({ 'case.advice': '初步分析', 'case.rights': '權利說明', 'case.draft': '書狀草稿', 'case.hearing': '模擬詢問' });
const roles = { client: '需要法律協助', lawyer: '執業律師', admin: '管理員' }; const home = (u) => ({ admin: '/admin', lawyer: '/desk' })[u?.role] ?? '/cases';
const A = ({ children }) => <Guard roles={['admin']}><div className="shell"><SideNav label="管理" items={[['/admin', '總覽', true], ['/admin/lawyers', '律師審核'], ['/admin/users', '使用者'], ['/admin/system', '系統紀錄'], ['/support', '客服']]} /><main id="main">{children}</main></div></Guard>;
createRoot(document.getElementById('root')).render(<BrowserRouter><AppProvider><RouteFocus /><Shell home={home}><Routes>
<Route path="/" element={<Home />} /><Route path="/guides" element={<Guides />} /><Route path="/lawyers" element={<Lawyers />} /><Route path="/lawyers/:id" element={<LawyerDetail />} />
<Route path="/login" element={<Login home={home} />} /><Route path="/register" element={<Register roleLabels={roles} home={home} />} /><Route path="/setup" element={<Setup />} /><Route path="/set-password" element={<SetPassword home={home} />} /><Route path="/account" element={<Guard><Account /></Guard>} />
<Route path="/cases" element={<Guard roles={['client']}><Cases /></Guard>} /><Route path="/cases/new" element={<Guard roles={['client']}><CaseNew /></Guard>} /><Route path="/cases/:id" element={<Guard roles={['client', 'lawyer']}><CaseDetail /></Guard>} />
<Route path="/desk" element={<Guard roles={['lawyer']}><LawyerDesk /></Guard>} /><Route path="/desk/profile" element={<Guard roles={['lawyer']}><LawyerProfile /></Guard>} />
<Route path="/support" element={<Guard><Support /></Guard>} /><Route path="/support/:id" element={<Guard><Ticket /></Guard>} />
<Route path="/admin" element={<A><AdminHome /></A>} /><Route path="/admin/lawyers" element={<A><AdminLawyers /></A>} /><Route path="/admin/users" element={<A><UsersAdmin roleLabels={roles} /></A>} /><Route path="/admin/system" element={<A><SystemAdmin /></A>} />
<Route path="*" element={<NotFound />} /></Routes></Shell></AppProvider></BrowserRouter>);
