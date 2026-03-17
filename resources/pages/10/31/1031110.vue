<template>
    <v-container fluid class="px-0 py-3"   v-resize="onResize">
        <BaseTabs>
            <BaseTab :name="$t('salary_payslip_month')" >
                <v-card align="center" justify="center" >
                    <v-row no-gutters align="center" justify="center">
                            <v-col cols="12" lg="6" class="px-1 py-1" align="center">
                                <span class="font-weight-bold red--text text-h5">{{ user.EMP_ID }} - {{ user.USER_NAME }}</span>
                            </v-col>
                            <v-col cols="12" lg="2" class="px-1 py-1" align='center'>
                                <BaseDatePicker month default outlined :label="$t('month')" v-model="selectedMonth" :clearable="false"></BaseDatePicker>
                            </v-col>
                            <v-col cols="12" lg="2" class="px-1 py-1">
                                <BaseButton btn_type="icon" medium icon_type="excel" setList:btn_text="$t('print')" @onclick="onReport1"  />
                            </v-col>
                            <v-col cols="12" lg="2" class="px-1 py-1">
                            </v-col>
                    </v-row>
                </v-card>

                <v-row no-gutters class="px-1 py-1" align='center' justify="center">
                    <v-col cols="12" lg="2" class="px-2 py-1" align='right' justify="center" style="color:#3271a8; font-weight:bold; font-size:14px">
                        {{ $t('Mã số thuế TNCN') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-1" align='left'>
                        <BaseInput :class="'text-right'"  outlined :clearable="false" :label="$t('')" v-model="data.PIT_TAX_NO"></BaseInput>
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-1" align='right' justify="center" style="color:#3271a8; font-weight:bold; font-size:14px">
                        {{ $t('Ngày vào làm việc') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-1" align='left'>
                        <BaseInput :class="'text-right'" outlined :clearable="false" :label="$t('')" v-model="data.JOIN_DT"></BaseInput>
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-1" align='right' justify="center" style="color:#3271a8; font-weight:bold; font-size:14px">
                        {{ $t('Vị trí công việc') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-1" align='left'>
                        <BaseInput :class="'text-right'" outlined :clearable="false" :label="$t('')" v-model="data.POS_NM"></BaseInput>
                    </v-col>
                    
                </v-row>

                <v-row no-gutters class="px-1 py-0" align='center' justify="center">
                    <v-col cols="12" lg="2" class="px-2 py-1" align='right' justify="center" style="color:#3271a8; font-weight:bold; font-size:14px">
                        {{ $t('Bộ phận / Tổ') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-1" align='left'>
                        <BaseInput :class="'text-right'" outlined :clearable="false" :label="$t('')" v-model="data.DEPT_NM"></BaseInput>
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold; font-size:14px">
                        {{ $t('Lương thực hiện') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" number outlined :clearable="false" :label="$t('')" v-model="data.CUR_SALARY"></BaseInput>
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold; font-size:14px">
                        {{ $t('Lương bảo hiểm') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" number outlined :clearable="false" :label="$t('')" v-model="data.INS_SALARY"></BaseInput>
                    </v-col>
                    
                </v-row>

                <v-row no-gutters class="px-1 py-1" >
                    <v-col cols="12" lg="2" class="px-2 py-2" align='right'  style="color:#3271a8; font-weight:bold; font-size:14px">
                        {{ $t('Lương tăng ca') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" number outlined :clearable="false" :label="$t('')" v-model="data.SAL_WITH_OT"></BaseInput>
                    </v-col>
                    
                </v-row>


                    <!-- ////////////////////////A.NGÀY CÔNG LÀM VIỆC (Actual Working Day)///////////////////////////////// -->
                    

                <v-row no-gutters class="px-0 py-1" align='center' justify="center">
                    <v-col cols="12" lg="12" class="px-1 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold; font-size:14px">
                        <v-card-title class="primary-gradient white--text py-0 " >
                        {{ $t('A.NGÀY CÔNG LÀM VIỆC &nbsp; &nbsp;&nbsp;&nbsp;') }}   
                        </v-card-title>
                        <v-card-title class="primary-gradient white--text py-0 " >
                        {{ $t('(Actual Working Day)  &nbsp; &nbsp;&nbsp;&nbsp;') }}  {{ data.C7 }}
                        </v-card-title>
                    </v-col>
                </v-row>

                    <v-row no-gutters class="px-1 py-1" align='center' justify="center">
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold; font-size:14px">
                        {{ $t('Thời gian làm việc') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" outlined :clearable="false" :label="$t('')" v-model="data.C8"></BaseInput>
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold; font-size:14px">
                        {{ $t('Phép năm') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" outlined :clearable="false" :label="$t('')" v-model="data.C9"></BaseInput>
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold; font-size:14px">
                        {{ $t('Ngày lễ') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" outlined :clearable="false" :label="$t('')" v-model="data.C10"></BaseInput>
                    </v-col>
                </v-row>

                <v-row no-gutters class="px-1 py-0" align='center' justify="center">
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold ; font-size:14px">
                        {{ $t('Ngày nghỉ chế độ') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" outlined :clearable="false" :label="$t('')" v-model="data.C11"></BaseInput>
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold ; font-size:14px">
                        {{ $t('Tai nạn lao động') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" outlined :clearable="false" :label="$t('')" v-model="data.C12"></BaseInput>
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold ; font-size:14px">
                        {{ $t(' Mang thai dưới 7tháng, Nuôi con dưới 1tuổi') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" outlined :clearable="false" :label="$t('')" v-model="data.PREGNANT"></BaseInput>
                    </v-col>
                </v-row>

                    

                    <!-- ////////////////////////A1.TỔNG LƯƠNG NGÀY CÔNG (Total Regular W.D Salary)///////////////////////////////// -->

                <v-row no-gutters class="px-0 py-1" align='center' justify="center">
                    <v-col cols="12" lg="12" class="px-1 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold ; font-size:14px">
                        <v-card-title class="primary-gradient white--text py-0 " >
                        {{ $t('A1.TỔNG LƯƠNG NGÀY CÔNG &nbsp;&nbsp;') }}  
                        </v-card-title>
                        <v-card-title class="primary-gradient white--text py-0 " >
                        {{ $t('(Total Regular W.D Salary)&nbsp;&nbsp;') }} {{ this._formatCurrency(data.C13, '', 0) }}
                        </v-card-title>
                        
                    </v-col>
                </v-row>

                <v-row no-gutters class="px-1 py-1" align='center' justify="center">
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold ; font-size:14px">
                        {{ $t('Lương ngày công') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" number outlined :clearable="false" :label="$t('')" v-model="data.C14"></BaseInput>
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold ; font-size:14px">
                        {{ $t('Mang thai dưới 7 tháng , Nuôi con dưới 1 tuổi ') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" number outlined :clearable="false" :label="$t('')" v-model="data.PREGNANT_AMT"></BaseInput>
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold ; font-size:14px">
                        {{ $t(' Thời gian hành kinh của nữ') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" number outlined :clearable="false" :label="$t('')" v-model="data.MENSTRUAL_AMT"></BaseInput>
                    </v-col>
                    
                </v-row>

                
                

                <!-- ////////////////////////B.SỐ GIỜ TĂNG CA (Overtime hours)///////////////////////////////// -->
                

                <v-row no-gutters class="px-0 py-1" align='center' justify="center">
                    <v-col cols="12" lg="12" class="px-1 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold ; font-size:14px">
                        <v-card-title class="primary-gradient white--text py-0 " >
                        {{ $t('B.SỐ GIỜ TĂNG CA (Overtime hours)') }}
                        </v-card-title>
                    </v-col>
                </v-row>

                <v-row no-gutters class="px-1 py-1" align='center' justify="center">
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold ; font-size:14px">
                        {{ $t('Số giờ nghỉ ngơi') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" outlined :clearable="false" :label="$t('')" v-model="data.OT_PLUS"></BaseInput>
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold ; font-size:14px">
                        {{ $t('Số giờ tăng ca 1.5') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" outlined :clearable="false" :label="$t('')" v-model="data.C15"></BaseInput>
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold ; font-size:14px">
                        {{ $t('Số giờ tăng ca đêm 2.15') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" outlined :clearable="false" :label="$t('')" v-model="data.C16"></BaseInput>
                    </v-col>
                </v-row>

                <v-row no-gutters class="px-1 py-0" align='center' justify="center">
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold ; font-size:14px">
                        {{ $t('Số giờ tăng ca 2.0') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" outlined :clearable="false" :label="$t('')" v-model="data.C17"></BaseInput>
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold ; font-size:14px">
                        {{ $t('Số giờ tăng ca 3.0') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" outlined :clearable="false" :label="$t('')" v-model="data.C18"></BaseInput>
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold ; font-size:14px">
                        {{ $t('Số giờ làm ca đêm 0.3') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" outlined :clearable="false" :label="$t('')" v-model="data.C19"></BaseInput>
                    </v-col>
                </v-row>

                

                    <!-- ////////////////////////B1.LƯƠNG TĂNG CA (OT Payment)///////////////////////////////// -->


                <v-row no-gutters class="px-0 py-1" align='center' justify="center">
                    <v-col cols="12" lg="12" class="px-1 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold ; font-size:14px">
                        <v-card-title class="primary-gradient white--text py-0 " >
                        {{ $t('B1.LƯƠNG TĂNG CA (OT Payment)') }}
                        </v-card-title>
                    </v-col>
                </v-row>

                <v-row no-gutters class="px-1 py-1" align='center' justify="center">
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold ; font-size:14px">
                        {{ $t('Lương tăng ca 1.5') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" number outlined :clearable="false" :label="$t('')" v-model="data.C20"></BaseInput>
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold ; font-size:14px">
                        {{ $t('Lương tăng ca đêm 2.15') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" number outlined :clearable="false" :label="$t('')" v-model="data.C21"></BaseInput>
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold ; font-size:14px">
                        {{ $t('Lương tăng ca 2.0') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" number outlined :clearable="false" :label="$t('')" v-model="data.C22"></BaseInput>
                    </v-col>
                </v-row>

                    <v-row no-gutters class="px-1 py-0" align='center' justify="center">
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold ; font-size:14px">
                        {{ $t('Số giờ tăng ca 3.0') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" number outlined :clearable="false" :label="$t('')" v-model="data.C23"></BaseInput>
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold ; font-size:14px">
                        {{ $t('Số giờ làm ca đêm 0.3') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" number outlined :clearable="false" :label="$t('')" v-model="data.C24"></BaseInput>
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold ; font-size:14px">
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                    </v-col>
                </v-row>

                <!-- ////////////////////////C.HỖ TRỢ PHỤ CẤP ((Subsidies, Allowance)///////////////////////////////// -->

                    
                <v-row no-gutters class="px-0 py-1" align='center' justify="center">
                    <v-col cols="12" lg="12" class="px-1 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold ; font-size:14px">
                        <v-card-title class="primary-gradient white--text py-0" >
                        {{ $t('C.HỖ TRỢ PHỤ CẤP') }}
                        </v-card-title>
                        <v-card-title class="primary-gradient white--text py-0" >
                        {{ $t('(Subsidies, Allowance)') }}
                        </v-card-title>
                    </v-col>
                </v-row>

                <v-row no-gutters class="px-1 py-1" align='center' justify="center">
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold ; font-size:14px">
                        {{ $t('Nuôi con nhỏ') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" number outlined :clearable="false" :label="$t('')" v-model="data.C30"></BaseInput>
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold ; font-size:14px">
                        {{ $t('Chuyên cần') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" number outlined :clearable="false" :label="$t('')" v-model="data.C25"></BaseInput>
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold ; font-size:14px">
                        {{ $t('Đi lại') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" number outlined :clearable="false" :label="$t('')" v-model="data.C31"></BaseInput>
                    </v-col>
                </v-row>

                <v-row no-gutters class="px-1 py-0" align='center' justify="center">
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold ; font-size:14px">
                        {{ $t('Nhà ở') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" number outlined :clearable="false" :label="$t('')" v-model="data.C32"></BaseInput>
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold ; font-size:14px">
                        {{ $t('Xăng xe') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" number outlined :clearable="false" :label="$t('')" v-model="data.C29"></BaseInput>
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold; font-size:14px">
                        {{ $t('PCCC') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" number outlined :clearable="false" :label="$t('')" v-model="data.FIRE_ALLOW"></BaseInput>
                    </v-col>
                </v-row>

                <v-row no-gutters class="px-1 py-1" align='center' justify="center">
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold ; font-size:14px">
                        {{ $t('Nặng nhọc') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" number  outlined :clearable="false" :label="$t('')" v-model="data.C26"></BaseInput>
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold ; font-size:14px">
                        {{ $t('Thâm niên') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" number outlined :clearable="false" :label="$t('')" v-model="data.C27"></BaseInput>
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold; font-size:14px">
                        {{ $t('Phát triển mẫu') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" number outlined :clearable="false" :label="$t('')" v-model="data.SKILL_ALLOW"></BaseInput>
                    </v-col>
                </v-row>

                <v-row no-gutters class="px-1 py-0" align='center' justify="center">
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold ; font-size:14px">
                        {{ $t('Chức danh công việc') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" number outlined :clearable="false" :label="$t('')" v-model="data.POSITION_ALLOW"></BaseInput>
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold ; font-size:14px">
                        {{ $t(' Trách nhiệm ATVSV') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" number outlined :clearable="false" :label="$t('')" v-model="data.ALLOW_VSV_K5"></BaseInput>
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold; font-size:14px">
                        {{ $t('Truy lãnh') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" number outlined :clearable="false" :label="$t('')" v-model="data.TRUYLANH"></BaseInput>
                    </v-col>
                </v-row>



                    <!-- ////////////////////////GIẢI THÍCH THUẾ TNCN///////////////////////////////// -->

<!--                 VNG-207 20231016 ẨN PHẦN THUẾ NÀY ĐI
                <v-row no-gutters class="px-0 py-1" align='center' justify="center">
                    <v-col cols="12" lg="12" class="px-1 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold; font-size:14px">
                        <v-card-title class="primary-gradient white--text py-0 " >
                        {{ $t('GIẢI THÍCH THUẾ TNCN') }}  
                        </v-card-title>
                    </v-col>
                </v-row>

                <v-row no-gutters class="px-0 py-1" align='center' justify="center">
                    <v-col cols="12" lg="12" class="px-1 py-0" align='left' justify="center" style="color:#3271a8; font-weight:bold; font-size:14px">
                        {{ $t('&nbsp; &nbsp;  &nbsp;Thuế TNCN tạm nộp=Thu nhập tính thuế x thuế suất (Biểu lũy tiến từng phần)') }}  
                    </v-col>
                </v-row>

                <v-row no-gutters class="px-0 py-1" align='center' justify="center">
                    <v-col cols="12" lg="12" class="px-1 py-0" align='left' justify="center" style="color:#3271a8; font-weight:bold; font-size:14px">
                        {{ $t('&nbsp; &nbsp;  &nbsp;Thu nhập tính thuế = Thu nhập chịu thuế - Các khoản giảm trừ') }}  
                    </v-col>
                </v-row>

                <v-row no-gutters class="px-0 py-1" align='center' justify="center">
                    <v-col cols="12" lg="12" class="px-1 py-0" align='left' justify="center" style="color:#3271a8; font-weight:bold; font-size:14px">
                        {{ $t('&nbsp; &nbsp;  &nbsp;Thu nhập chịu thuế = [(Lương chính thức+tăng ca 100%+các phụ cấp+Truy lãnh+khác(Thưởng năng suất +Thưởng cuối năm+ thường thâm niên+Ứng lương+Trị giá quà 2/9+trung thu+30/4+Tết)') }}  
                    </v-col>
                </v-row>

                <v-row no-gutters class="px-0 py-1" align='center' justify="center">
                    <v-col cols="12" lg="12" class="px-1 py-0" align='left' justify="center" style="color:#3271a8; font-weight:bold; font-size:14px">
                        {{ $t('&nbsp; &nbsp;  &nbsp;Các khoảm giảm trừ = Giảm trừ(GT)bản thân - GTNPT- BHXH + BHYT + BHTN - Truy thu]] x Thuế suất') }}  
                    </v-col>
                </v-row>

                    <v-row no-gutters class="px-0 py-1" align='center' justify="center">
                    <v-col cols="12" lg="12" class="px-1 py-0" align='left' justify="center" style="color:#3271a8; font-weight:bold; font-size:14px">
                        {{ $t('&nbsp; &nbsp;  &nbsp;')}}
                        <span class="font-weight-bold red--text text-decoration-underline">{{ $t('Chú ý:&nbsp;')}}</span>
                            {{('Thu nhập chịu thuế là tiền lương, tiền công, tiền thù lao, các khoản thu nhập khác mà người lao động nhận được trong kỳ tính thuế') }}  
                    </v-col>
                </v-row>

                <v-row no-gutters class="px-1 py-1" align='center' justify="center">
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold ; font-size:14px">
                        {{ $t('Thuế TNCN tạm nộp') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" number outlined :clearable="false" :label="$t('')" v-model="data.PIT"></BaseInput>
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold ; font-size:14px">
                        {{ $t('Thu nhập tính thuế') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" number outlined :clearable="false" :label="$t('')" v-model="data.TNTT"></BaseInput>
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold; font-size:14px">
                        {{ $t('Thu nhập chịu thuế') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" number outlined :clearable="false" :label="$t('')" v-model="data.INCOME_AMT2"></BaseInput>
                    </v-col>
                </v-row>

                <v-row no-gutters class="px-1 py-0" align='center' justify="center">
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold ; font-size:14px">
                        {{ $t('Lương chính thức (A1)') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" number outlined :clearable="false" :label="$t('')" v-model="data.C13"></BaseInput>
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold ; font-size:14px">
                        {{ $t('Lương tăng ca 100% (B1)') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" number outlined :clearable="false" :label="$t('')" v-model="data.OT_100"></BaseInput>
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold; font-size:14px">
                        {{ $t(' Các khoản phụ cấp (C1-12 )') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" number outlined :clearable="false" :label="$t('')" v-model="data.TOTAL_ALLOW"></BaseInput>
                    </v-col>
                </v-row>

                    <v-row no-gutters class="px-1 py-0" align='center' justify="center">
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold ; font-size:14px">
                        {{ $t('Truy lãnh (C13)') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" number outlined :clearable="false" :label="$t('')" v-model="data.C39"></BaseInput>
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold; font-size:14px">
                        {{ $t('Khác (Thưởng năng suất+Thưởng cuối năm+thưởng thâm niên+Ứng lương+Trị giá quà 2/9+trung thu+30/4+Tết)') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" number outlined :clearable="false" :label="$t('')" v-model="data.INC_AMT"></BaseInput>
                    </v-col>
                        <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold ; font-size:14px">
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                    </v-col>
                </v-row>

                <v-row no-gutters class="px-0 py-1" align='center' justify="center">
                    <v-col cols="12" lg="12" class="px-1 py-0" align='left' justify="center" style="color:#f54242; font-weight:bold; font-size:14px">
                        {{ $t('&nbsp; &nbsp;  &nbsp;  CÁC KHOẢN GIẢM TRỪ: &nbsp; &nbsp;  &nbsp;') }}  {{ this._formatCurrency(data.TOTAL_ADVANCE, '', 0) }}
                    </v-col>
                </v-row>

                <v-row no-gutters class="px-1 py-0" align='center' justify="center">
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold ; font-size:14px">
                        {{ $t('Giảm trừ bản thân (11,000,000/người)') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" number outlined :clearable="false" :label="$t('')" v-model="data.TAX_PAYER_AMT"></BaseInput>
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold; font-size:14px">
                        {{ $t('Giảm trừ người phụ thuộc (4,400,000/người)') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" number outlined :clearable="false" :label="$t('')" v-model="data.FAMILY_AMT"></BaseInput>
                        
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold ; font-size:14px">
                        {{ $t('Trừ các khoản [BHXH+YT+TN] ') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" number outlined :clearable="false" :label="$t('')" v-model="data.C34_ALL"></BaseInput>
                    </v-col>
                </v-row>

                    <v-row no-gutters class="px-1 py-1" align='center' justify="center">
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold ; font-size:14px">
                        {{ $t('Truy thu') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" number outlined :clearable="false" :label="$t('')" v-model="data.C39"></BaseInput>
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold; font-size:14px">
                        {{ $t('Thuế suất') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" number outlined :clearable="false" :label="$t('')" v-model="data.PIT_RATE"></BaseInput>
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold ; font-size:14px">
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                    </v-col>
                </v-row>
 -->





                <!-- ////////////////////////TỔNG THU NHẬP (INCOME TOTAL)///////////////////////////////// -->

                    
                <v-row no-gutters class="px-0 py-1" align='center' justify="center">
                    <v-col cols="12" lg="12" class="px-1 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold; font-size:14px">
                        <v-card-title class="primary-gradient white--text py-0 " >
                        {{ $t('TỔNG THU NHẬP (INCOME TOTAL) &nbsp; &nbsp; ') }}  <span class="font-weight-bold text-h5">  {{this._formatCurrency(data.GROSS_AMT,'' , 0) }}</span>
                        </v-card-title>
                    </v-col>
                </v-row>


                <!-- ////////////////////////CÁC KHOẢN KHẤU TRỪ (DEDUCTION)///////////////////////////////// -->

                    
                <v-row no-gutters class="px-0 py-1" align='center' justify="center">
                    <v-col cols="12" lg="12" class="px-1 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold; font-size:14px">
                        <v-card-title class="primary-gradient white--text py-0 " >
                        {{ $t('CÁC KHOẢN KHẤU TRỪ (DEDUCTION)') }}  
                        </v-card-title>
                    </v-col>
                </v-row>

                <v-row no-gutters class="px-1 py-1" align='center' justify="center">
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold; font-size:14px">
                        {{ $t('Bảo Hiểm Xã Hội - 8%') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" number outlined :clearable="false" :label="$t('')" v-model="data.C34"></BaseInput>
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold; font-size:14px">
                        {{ $t('Bảo Hiểm Y Tế - 1.5%') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" number outlined :clearable="false" :label="$t('')" v-model="data.C35"></BaseInput>
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold; font-size:14px">
                        {{ $t('Bảo Hiểm Thất Nghiệp - 1%') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" number outlined :clearable="false" :label="$t('')" v-model="data.C36"></BaseInput>
                    </v-col>
                </v-row>

                <v-row no-gutters class="px-1 py-0" align='center' justify="center">
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold ; font-size:14px">
                        {{ $t('Phí Công Đoàn') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" number outlined :clearable="false" :label="$t('')" v-model="data.C37"></BaseInput>
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold ; font-size:14px">
                        {{ $t('Thuế thu nhập') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" number outlined :clearable="false" :label="$t('')" v-model="data.PIT"></BaseInput>
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold ; font-size:14px">
                        {{ $t('Truy thu') }}
                    </v-col>
                    <v-col cols="12" lg="2" class="px-2 py-0" align='left'>
                        <BaseInput :class="'text-right'" number outlined :clearable="false" :label="$t('')" v-model="data.C40"></BaseInput>
                    </v-col>
                </v-row>


                    <!-- ////////////////////////THỰC NHẬN (ACTUAL RECEIVED)///////////////////////////////// -->


                <v-row no-gutters class="px-0 py-1" align='center' justify="center">
                    <v-col cols="12" lg="12" class="px-1 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold; font-size:14px">
                        <v-card-title class="primary-gradient white--text py-0 " >
                        {{ $t('THỰC NHẬN (ACTUAL RECEIVED) &nbsp; &nbsp; ') }}  <span class="font-weight-bold text-h5" style="currency">  {{this._formatCurrency(data.C41,'' , 0) }}</span>
                        </v-card-title>
                    </v-col>
                </v-row>
                <v-row no-gutters class="px-0 py-1">
                    <v-col cols="12" lg="3" class=" px-2 py-2"  style="color:#FF0000; font-weight:bold ; font-size:14px">
                        {{ $t('Cách tính lương ngày công:') }}
                    </v-col>
                </v-row>
                <v-row  no-gutters class="px-0 ">
                    <v-col cols="12" lg="12" class=" px-2 "  style="color:#3271a8; font-weight:bold ; font-size:14px">
                        {{ $t('Lương ngày công = (Lương cơ bản / Tổng số giờ làm việc bình thường trong tháng) x Số giờ công làm việc thực tế .') }}
                    </v-col>
                </v-row>

                <v-row no-gutters class="px-0 py-1">
                    <v-col cols="12" lg="3" class=" px-2 py-2"  style="color:#FF0000; font-weight:bold ; font-size:14px">
                        {{ $t('Cách tính tiền lương làm thêm giờ:') }}
                    </v-col>
                </v-row>
                <v-row  no-gutters class="px-0 ">
                    <v-col cols="12" lg="12" class=" px-2 "  style="color:#3271a8; font-weight:bold ; font-size:14px">
                        {{ $t('Lương làm thêm giờ = ((Lương BHXH + thưởng chuyên cần)/Tổng số giờ làm việc bình thường trong tháng (192 hoặc 200 hoặc không quá 208)) X( số giờ làm thêm + số giờ nghỉ ngơi để làm thêm giờ) X 150%.') }}
                    </v-col>
                </v-row>
                
            </BaseTab>
            <BaseTab :name="$t('pit_finalize')" >
                <v-card align="center" justify="center" >
                    <v-row no-gutters align="center" justify="center">
                            <v-col cols="12" lg="6" class="px-1 py-1" align="center">
                                <span class="font-weight-bold red--text text-h5">{{ user.EMP_ID }} - {{ user.USER_NAME }}</span>
                            </v-col>
                            <v-col cols="12" lg="3" class="px-1 py-1" align='center'>
                               
                            </v-col>
                            <v-col cols="10" lg="2" class="px-1 py-1" align='center'>
                                <BaseDatePicker year default outlined :label="$t('year')" v-model="selectedYear" :clearable="false"></BaseDatePicker>
                            </v-col>
                            <v-col cols="2" lg="1" class="px-1 py-1">
                                <BaseButton btn_type="icon" medium icon_type="excel" setList:btn_text="$t('print')" @onclick="onReport2"  />
                            </v-col>
         
                    </v-row>
                    <v-row no-gutters>
                        <v-col cols="12" lg="3" class="px-1 py-1" align="center">
                            <BaseInput  :class="'text-right'" outlined :clearable="false" :label="$t('ma_so_thue_tncn')" v-model="data2.PIT_TAX_NO"></BaseInput>
                        </v-col>
                         <v-col cols="12" lg="3" class="px-1 py-1" align="center">
                            <BaseInput  :class="'text-right'" outlined :clearable="false" :label="$t('join_date')" v-model="data2.JOIN_DT"></BaseInput>
                        </v-col>
                         <v-col cols="12" lg="3" class="px-1 py-1" align="center">
                            <BaseInput  :class="'text-right'" outlined :clearable="false" :label="$t('position')" v-model="data2.POS_TYPE"></BaseInput>
                        </v-col>
                        <v-col cols="12" lg="3" class="px-1 py-1" align="center">
                            <BaseInput  :class="'text-right'" outlined :clearable="false" :label="$t('bo_phan')" v-model="data2.DEPARTMENT"></BaseInput>
                        </v-col>
                    </v-row>
                  
                    <v-row no-gutters class="px-0 py-1" align='center' justify="center">
                        <v-col cols="12" lg="12" class="px-1 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold; font-size:14px">
                            <v-card-title class="primary-gradient white--text py-0 " >
                            <v-row no-gutters>
                                {{ $t('a.total_income') }}   
                                <v-spacer></v-spacer>
                                 {{ formatNumber(data2.TOTAL_INCOME_G) }}
                            </v-row>
                            </v-card-title>
                        </v-col>
                    </v-row>
                    <v-row no-gutters>
                        <v-col cols="12" lg="3" class="px-1 py-1" align="center">
                            <BaseInput number :class="'text-right'" outlined :clearable="false" :label="$t('1.tong_luong')" v-model="data2.WD_SALARY"></BaseInput>
                        </v-col>
                         <v-col cols="12" lg="3" class="px-1 py-1" align="center">
                            <BaseInput number :class="'text-right'" outlined :clearable="false" :label="$t('2.thuong_luong_thang_13')" v-model="data2.BN_TOTAL_AMT"></BaseInput>
                        </v-col>
                         <v-col cols="12" lg="3" class="px-1 py-1" align="center">
                            <BaseInput number :class="'text-right'" outlined :clearable="false" :label="$t('3.tong_cac_khoan_phu_cap')" v-model="data2.TOTAL_ALLOW2"></BaseInput>
                        </v-col>
                        <v-col cols="12" lg="3" class="px-1 py-1" align="center">
                            <BaseInput number :class="'text-right'" outlined :clearable="false" :label="$t('4.thuong_nang_xuat_&_cac_khoan_phu_cap_linh_hoat_&tcvp')" v-model="data2.REIM_AMT"></BaseInput>
                        </v-col>
                    </v-row>
                    <v-row no-gutters>
                        <v-col cols="12" lg="3" class="px-1 py-1" align="center">
                            <BaseInput number :class="'text-right'" outlined :clearable="false" :label="$t('5.tong_tang_ca')" v-model="data2.TOTAL_OT"></BaseInput>
                        </v-col>
                         <v-col cols="12" lg="3" class="px-1 py-1" align="center">
                            <BaseInput number :class="'text-right'" outlined :clearable="false" :label="$t('6.tro_cap_thoi_viec')" v-model="data2.SEVERANCE_AMT"></BaseInput>
                        </v-col>
                         <v-col cols="12" lg="3" class="px-1 py-1" align="center">
                            <BaseInput number :class="'text-right'" outlined :clearable="false" :label="$t('7.phep_nam_con_lai')" v-model="data2.ALE_STOP_AMT"></BaseInput>
                        </v-col>
                        <v-col cols="12" lg="3" class="px-1 py-1" align="center">
                            <BaseInput number :class="'text-right'" outlined :clearable="false" :label="$t('8.truy_lanh')" v-model="data2.RETURN_AMT"></BaseInput>
                        </v-col>
                    </v-row>
                   
                    <v-row no-gutters>
                        <v-col cols="12" lg="3" class="px-1 py-1" align="center">
                            <BaseInput number :class="'text-right'" outlined :clearable="false" :label="$t('9.vi_pham_hd')" v-model="data2.BREAK_CON_AMT"></BaseInput>
                        </v-col>
                       
                    </v-row>
                    <v-row no-gutters class="px-0 py-1" align='center' justify="center">
                        <v-col cols="12" lg="12" class="px-1 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold; font-size:14px">
                            <v-card-title class="primary-gradient white--text py-0 " >
                            <v-row no-gutters>
                                {{ $t('b.non_taxable_income') }}   
                                <v-spacer></v-spacer>
                                 {{ formatNumber(data2.TOTAL_MIENTHUE) }}
                            </v-row>
                            </v-card-title>
                        </v-col>
                    </v-row>
                    <v-row no-gutters>
                        <v-col cols="12" lg="3" class="px-1 py-1" align="center">
                            <BaseInput number :class="'text-right'" outlined :clearable="false" :label="$t('10.tro_cap_thoi_viec')" v-model="data2.SEVERANCE_AMT"></BaseInput>
                        </v-col>
                         <v-col cols="12" lg="3" class="px-1 py-1" align="center">
                            <BaseInput number :class="'text-right'" outlined :clearable="false" :label="$t('11.tang_ca')" v-model="data2.OT_NO_TAX"></BaseInput>
                        </v-col>
                         <v-col cols="12" lg="3" class="px-1 py-1" align="center">
                            <BaseInput number :class="'text-right'" outlined :clearable="false" :label="$t('12.mang_thai_7_thang')" v-model="data2.WT_ALLOW_C3"></BaseInput>
                        </v-col>
                        <v-col cols="12" lg="3" class="px-1 py-1" align="center">
                            <BaseInput number :class="'text-right'" outlined :clearable="false" :label="$t('13.cac_khoan_mien_thue_khac')" v-model="data2.TOTAL_ALLOW_K"></BaseInput>
                        </v-col>
                    </v-row>
                    <v-row no-gutters class="px-0 py-1" align='center' justify="center">
                        <v-col cols="12" lg="12" class="px-1 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold; font-size:14px">
                            <v-card-title class="primary-gradient white--text py-0 " >
                                <v-row no-gutters>
                                    {{ $t('c.final_taxable_income') }}   
                                    <v-spacer></v-spacer>
                                    {{ formatNumber(data2.FINAL_INCOME_AMT_2) }}
                                </v-row>
                            </v-card-title>
                        </v-col>
                    </v-row>
                     <v-row no-gutters class="px-0 py-1" align='center' justify="center">
                        <v-col cols="12" lg="12" class="px-1 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold; font-size:14px">
                            <v-card-title class="primary-gradient white--text py-0 " >
                                <v-row no-gutters>
                                    {{ $t('d.total_deduct_amt') }}   
                                    <v-spacer></v-spacer>
                                    {{ formatNumber(data2.TOTAL_DEDUCT_AMT) }}
                                </v-row>
                            </v-card-title>
                        </v-col>
                    </v-row>
                    <v-row no-gutters>
                        <v-col cols="12" lg="3" class="px-1 py-1" align="center">
                            <BaseInput number :class="'text-right'" outlined :clearable="false" :label="$t('14.tong_tien_dong_bhxh_+_bhyt_+_bhtn')" v-model="data2.TOTAL_INSURANCE_AMT"></BaseInput>
                        </v-col>
                         <v-col cols="12" lg="3" class="px-1 py-1" align="center">
                            <BaseInput number :class="'text-right'" outlined :clearable="false" :label="$t('15.tong_giam_tru_ban_than(11.000/nguoi)')" v-model="data2.TAX_PAYER_AMT"></BaseInput>
                        </v-col>
                         <v-col cols="12" lg="3" class="px-1 py-1" align="center">
                            <BaseInput number :class="'text-right'" outlined :clearable="false" :label="$t('16.tong_giam_tru_nguoi_phu_thuoc(4.400.000/nguoi)')" v-model="data2.TAX_DEPEND_AMT"></BaseInput>
                        </v-col>
                     
                    </v-row>
                     <v-row no-gutters class="px-0 py-1" align='center' justify="center">
                        <v-col cols="12" lg="12" class="px-1 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold; font-size:14px">
                            <v-card-title class="primary-gradient white--text py-0 " >
                                <v-row no-gutters>
                                    {{ $t('e.final_assessable_income') }}   
                                    <v-spacer></v-spacer>
                                    {{ formatNumber(data2.FINAL_INCOME_BEFORE_TAX) }}
                                </v-row>
                            </v-card-title>
                        </v-col>
                    </v-row>
                    <v-row no-gutters>
                        <v-col cols="12" lg="3" class="px-1 py-1" align="center">
                            <BaseInput number :class="'text-right'" outlined :clearable="false" :label="$t('17.so_thang_lam_viec')" v-model="data2.TOTAL_MONTH"></BaseInput>
                        </v-col>
                        <v-col cols="12" lg="3" class="px-1 py-1" align="center">
                            <BaseInput number :class="'text-right'" outlined :clearable="false" :label="$t('18.thu_nhap_tinh_thue_binh_quan_thang')" v-model="data2.TNT_BINHQUAN  "></BaseInput>
                        </v-col>
                        <v-col cols="12" lg="3" class="px-1 py-1" align="center">
                            <BaseInput number :class="'text-right'" outlined :clearable="false" :label="$t('19.thue_tncn_da_tam_nop_trong_nam(luy_tuyen)')" v-model="data2.FINAL_INCOME_TAX_AVG"></BaseInput>
                        </v-col>
                    </v-row>
                    <v-row no-gutters class="px-0 py-1" align='center' justify="center">
                        <v-col cols="12" lg="12" class="px-1 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold; font-size:14px">
                            <v-card-title class="primary-gradient white--text py-0 " >
                                <v-row no-gutters>
                                    {{ $t('f.income_tax') }}   
                                    <v-spacer></v-spacer>
                                    {{ formatNumber(data2.FINAL_INCOME_TAX)}}
                                </v-row>
                            </v-card-title>
                        </v-col>
                    </v-row>
                    <v-row no-gutters>
                        <v-col cols="12" lg="3" class="px-1 py-1" align="center">
                            <BaseInput  number :class="'text-right'" outlined :clearable="false" :label="$t('20.tong_tien_tncn_da_tam_nop')" v-model="data2.PIT_DEDUCTED" ></BaseInput>
                        </v-col>
                    
                    </v-row>
                     <v-row no-gutters class="px-0 py-1" align='center' justify="center">
                        <v-col cols="12" lg="12" class="px-1 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold; font-size:14px">
                            <v-card-title class="primary-gradient white--text py-0 " >
                                <v-row no-gutters>
                                    {{ $t('g.tax_refund') }}   
                                    <v-spacer></v-spacer>
                                    {{ formatNumber(data2.FINAL_INCOME_TAX_REFUND)}}
                                </v-row>
                            </v-card-title>
                        </v-col>
                    </v-row>
                     <v-row no-gutters class="px-0 py-1" align='center' justify="center">
                        <v-col cols="12" lg="12" class="px-1 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold; font-size:14px">
                            <v-card-title class="primary-gradient white--text py-0 " >
                                <v-row no-gutters>
                                    {{ $t('h.tax_balance') }}   
                                    <v-spacer></v-spacer>
                                    {{ formatNumber(data2.FINAL_INCOME_TAX_BALANCE) }}
                                </v-row>
                            </v-card-title>
                        </v-col>
                    </v-row>
                </v-card>

                

               
            </BaseTab>
            <BaseTab :name="$t('Yearly_Bonus')">
                <v-card align = "center" justify="center">
                    <v-row no-gutters align="center" justify="center">
                            <v-col cols="12" lg="9" class="px-1 py-1" align="center">
                                <span class="font-weight-bold red--text text-h5">{{ user.EMP_ID }} - {{ user.USER_NAME }}</span>
                            </v-col>
                            <v-col cols="12" lg="2" class="px-1 py-1" align="center">
                                <BaseDatePicker year default outlined :label="$t('year')" v-model="selectedYear3" :clearable="false"></BaseDatePicker>
                            </v-col>
                            <v-col cols="12" lg="1" class="px-1 py-1" align="center"></v-col>
         
                    </v-row>
                    <v-row no-gutters>
                         <v-col cols="12" lg="3" class="px-1 py-1" align="center">
                            <BaseInput  :class="'text-right'" outlined :clearable="false" :label="$t('join_date')" v-model="data3.JOIN_DT"></BaseInput>
                        </v-col> 
                        <v-col cols="12" lg="1" class="px-1 py-1" align="center"></v-col>
                         <v-col cols="12" lg="3" class="px-1 py-1" align="center">
                            <BaseInput  :class="'text-right'" outlined :clearable="false" :label="$t('position')" v-model="data3.POS_TYPE"></BaseInput>
                        </v-col>
                        <v-col cols="12" lg="1" class="px-1 py-1" align="center"></v-col>
                        <v-col cols="12" lg="3" class="px-1 py-1" align="center">
                            <BaseInput  :class="'text-right'" outlined :clearable="false" :label="$t('bo_phan')" v-model="data3.DEPARTMENT"></BaseInput>
                        </v-col>
                    </v-row>

                    <v-row no-gutters class="px-0 py-1" align='center' justify="center">
                        <v-col cols="12" lg="12" class="px-1 py-0" align='right' justify="center" style="color:#3271a8; font-weight:bold; font-size:14px">
                            <v-card-title class="primary-gradient white--text py-0 " >
                            <v-row no-gutters>
                                {{ $t('Yearly Bonus') }}
                            </v-row>
                            </v-card-title>
                        </v-col>
                    </v-row>

                    <v-row no-gutters>
                        <v-col cols="12" lg="3" class="px-1 py-1" align="center">
                            <BaseInput number :class="'text-right'" outlined :clearable="false" :label="$t('thuong cuoi nam')" v-model="data3.BN_AMT"></BaseInput>
                        </v-col>
                         <v-col cols="12" lg="3" class="px-1 py-1" align="center">
                            <BaseInput number :class="'text-right'" outlined :clearable="false" :label="$t('thuong tham nien')" v-model="data3.INCENTIVE"></BaseInput>
                        </v-col>
                        <v-col cols="12" lg="3" class="px-1 py-1" align="center">
                            <BaseInput number :class="'text-right'" outlined :clearable="false" :label="$t('tong tien thuong')" v-model="data3.TOTAL_AMT"></BaseInput>
                        </v-col>
                        <v-col cols="12"  lg="3" class="px-1 py-1" align="center">
                            <BaseInput number :class="'text-right'" outlined :clearable="false" :label="$t('thue phai nop')" v-model="data3.INCOME_TAX"></BaseInput>
                        </v-col>
                    </v-row>
                    <v-row no-gutters>
                        <v-col cols="12" lg="3" class="px-1 py-1" align="center"></v-col>
                        <v-col cols="12" lg="3" class="px-1 py-1" align="center"></v-col>
                        <v-col cols="12" lg="3" class="px-1 py-1" align="center"></v-col>
                        <v-col cols="12" lg="3" class="px-1 py-1" align="center">
                            <BaseInput number :class="'text-right'" outlined :clearable="false" :label="$t('thuc lanh')" v-model="data3.BN_RECEIVE_AMT"></BaseInput>
                        </v-col>
                    </v-row>
                    

                </v-card>
            
            </BaseTab>
        </BaseTabs>
                           

        
    </v-container>
</template>


<script>



export default {
    layout: 'default',
    middleware: 'user',

    components: {
        
    },

    data: () => ({
        companyList: [],
        selectedMonth:null,
        selectedCompany:null,
        selectedYear:null,
        data:{},
        params: null,
        data2:{},
        data3:{},
        selectedYear3:null,


    }),
    computed:
    {
        user: function () {
            return this.$store.getters["auth/user"];
        },
        limitHeight() { return this.windowHeight - 150 },
        
    }, 

    watch: {
        selectedMonth: function(value){
            if(value){
            this.onSearch();
            }
       
        },
        selectedYear: function(value){
            if(value){
            this.onSearch2();
            }
       
        },
        selectedYear3: function(value){
            if(value){
            this.onSearch3();
            }
       
        }
    },

    async created() {
        this.selectedCompany = this.user.TCO_COMPANY_PK;
        this.companyList = await this._getCompany();
       
        this.initOject();
    },

    methods: {
        initOject() {
            this.params = [
                "WORK_MON", "EMP_ID" , "FULL_NAME","C3","C4","C5","C6","C7","C8","C9","C10","C11","C12",
                "PREGNANT","C13","C14", "PREGNANT_AMT","MENSTRUAL_AMT","OT_PLUS","C15","C16","C17","C18","C19","C20","C21","C22",
                "C23","C24","C30","C25","C31","C32","C29","FIRE_ALLOW","C26","C27","SKILL_ALLOW","POSITION_ALLOW","ALLOW_VSV_K5",
                "C33","GROSS_AMT","C34","C35","C36","C37","PIT","C40","C41","C43","TNTT","INCOME_AMT2","C13","OT_100","TOTAL_ALLOW",
                "C39","INC_AMT","TOTAL_ADVANCE","TAX_PAYER_AMT","FAMILY_AMT","C34_ALL","PIT_RATE", "INS_SALARY"

            ];
             this.data = this._initObject(this.params);
            
        },
        
        async prepareCommonData() {
           

        },

        async onSearch(){
            const dso = {
                type: 'control',
                selpro: 'hr_1031110_payslip',
                para: [this.selectedCompany,this.selectedMonth, this.user.EMP_ID]
            }
            const result = await this._dsoCall(dso, 'select', true);
            if (result) {
                    this.data = result;
            } 
            
        },

       

       

        async onReport1() {
            // let reportList= [
            //     { CODE: '01', NAME: 'pay_slip', PATH: 'report/10/31/standard/1031110_rpt_salary_pay_slip_hs_2021.xlsx'},
            // ];

           // let report_no = '01';
            let report_path = 'report/10/31/standard/1031110_rpt_salary_pay_slip_hs_2021.xlsx';
            let report_name = "pay_slip.xlsx" ;

            let excel = [
            //sheet1
            {
              sheet: 1,
              insertRange: [
                { range: "A1:F62" , proc: "hr_1031110_payslip", params: [this.selectedCompany, this.selectedMonth, this.user.EMP_ID]  },
              ],
            },
          ];

          if (excel == null) 
            { return;}
          if(!report_path) {
                this.showNotification(
                    "danger",
                    this.$t("please_select_report"),
                    "", 
                    4000
                    );
                return;
                }


            const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel)  } }  );
            if(res && res.size > 0){
                this._ExcelSaveAs(res, report_name); 
                } 
            else {
                this.showNotification( "danger", this.$t("fail_to_export_report"), "", 4000 );
                }
            
        },
        ///TAB 2
        async onSearch2(){
            const dso = {
                type: 'control',
                selpro: 'HR_1031110_PAYSLIP_MONTH',
                para: [this.selectedYear, this.user.EMP_ID]
            }
            const result = await this._dsoCall(dso, 'select', true);
          
            if (result) {
                    this.data2 = result;
                   

            } 
          
        },
        ///TAB 3
        async onSearch3(){
            const dso = {
                type: 'control',
                selpro: 'HR_1031110_YEARLY_BONUS',
                para: [this.selectedYear3, this.user.EMP_ID]
            }
            const result = await this._dsoCall(dso, 'select', true);
          
            if (result) {
                    this.data3 = result;
                   

            } 
          
        },
        formatNumber(val){
            if (val) {
               let num =  val.toLocaleString('en-US');
               console.log(num);
                return num;
            }
        },
        async onReport2() {
            // let reportList= [
            //     { CODE: '01', NAME: 'pay_slip', PATH: 'report/10/31/standard/1031110_rpt_salary_pay_slip_hs_2021.xlsx'},
            // ];

           // let report_no = '01';
            let report_path = 'report/10/31/standard/rpt_1031110_salary_payslip_year.xlsx';
            let report_name = "pay_slip_year.xlsx" ;

            let excel = [
            //sheet1
            {
              sheet: 1,
              insertRange: [
                { range: "A1:F37", proc: "HR_RPT_1031110_PAYSLIP_YEAR", params: [this.selectedYear, this.user.EMP_ID]  },
              ],
            },
          ];

          if (excel == null) 
            { return;}
          if(!report_path) {
                this.showNotification(
                    "danger",
                    this.$t("please_select_report"),
                    "",
                    4000
                    );
                return;
                }


            const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel)  } }  );
            if(res && res.size > 0){
                this._ExcelSaveAs(res, report_name); 
                } 
            else {
                this.showNotification( "danger", this.$t("fail_to_export_report"), "", 4000 );
                }
            
        },
            
    }
}

</script>

<style scoped>
div.text-right >>> div > div > div > div > input  {
    text-align: right !important;
}
</style>