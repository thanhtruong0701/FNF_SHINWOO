<template>
    <v-container fluid class="px-0 py-3"   v-resize="onResize">
        <v-card align="center" justify="center">
            <v-row no-gutters align="center" justify="center">
                <v-col cols="12" lg="6" class="px-1 py-1">
                    <span class="font-weight-bold red--text text-h5" >{{ user.EMP_ID }} - {{ user.USER_NAME }}</span>
                </v-col>
                <v-col cols="12" lg="2" class="px-1 py-1">
                    <BaseDatePicker month default outlined :label="$t('month')" v-model="selectedMonth" :clearable="false"></BaseDatePicker>
                </v-col>
                <v-col cols="12" lg="2" class="px-1 py-1">
                    <!-- <BaseButton btn_type="icon" icon_type="excel" medium setlist:btn-text="$t('print')" @onclick="onReport"></BaseButton> -->
                </v-col>
                <v-col cols="12" lg="2" class="px-1 py-1"></v-col>
            </v-row>
        </v-card>
        
        <v-row no-gutters class="px-5 py-1" align="center" justify="center">
            <v-col cols="12" lg="2" class="px-5 py-1" align="left" justify="center">{{ $t('Tên xưởng SX-Factory') }}</v-col>
            <v-col cols="12" lg="2" class="px-1 py-1" align="left" justify="center">
                <span class="font-weight-bold">{{ data.FACT_NM }}</span>
            </v-col>
            <v-col cols="12" lg="2" class="px-1 py-1" align="left" justify="center">{{ $t('Tài khoản - Bank Acc No') }}</v-col>
            <v-col cols="12" lg="2" class="px-1 py-1" align="left" justify="center">
                <span class="font-weight-bold">{{ data.ACCOUNT_NO }}</span>
            </v-col>
            <v-col cols="12" lg="2" class="px-1 py-1" align="left" justify="center">{{ $t('Ngày vào') }}</v-col>
            <v-col cols="12" lg="2" class="px-1 py-1" align="left" justify="center">
                <span class="font-weight-bold">{{ data.JOIN_DT }}</span>
            </v-col>
        </v-row>

        <v-row no-gutters class="px-5 py-1" align="center" justify="center">
            <v-col cols="12" lg="2" class="px-5 py-1" align="left" justify="center">{{ $t('Tên bộ phận -  Dept') }}</v-col>
            <v-col cols="12" lg="2" class="px-1 py-1" align="left" justify="center">
                <span class="font-weight-bold">{{ data.DEPT_NM }}</span>
            </v-col>
            <v-col cols="12" lg="2" class="px-1 py-1" align="left" justify="center">{{ $t('Mã số thuế TNCN - PIT No') }}</v-col>
            <v-col cols="12" lg="2" class="px-1 py-1" align="left" justify="center">
                <span class="font-weight-bold">{{ data.PIT_NO }}</span>
            </v-col>
            <v-col cols="12" lg="2" class="px-1 py-1" align="left" justify="center">{{ $t('Vị trí') }}</v-col>
            <v-col cols="12" lg="2" class="px-1 py-1" align="left" justify="center">
                <span class="font-weight-bold">{{ data.POS_NM }}</span>
            </v-col>
        </v-row>
        
        <v-row no-gutters class="px-1 py-1" align="left" justify="center">
            <v-col cols="12" lg="12" class="px-1 py-1" justify="center" style="background-color: rgb(241, 241, 137); font-weight: bold;">
                    {{ $t('Thông tin lương và các khoản phụ cấp') }}
            </v-col>
        </v-row>

        <v-row no-gutters class="px-5 py-1" align="center" justify="center">
            <v-col cols="12" lg="3" class="px-5 py-1" align="left" justify="center">{{ $t('Lương cơ bản (mức cũ)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.SALARY_L1) }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('PC Trách nhiệm (mức cũ)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.RESPON_ALLOW_L1) }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('PC Quản lý (mức cũ)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.MANAGEMENT_ALLOW_L1) }}</span>
            </v-col>
        </v-row>

        <v-row no-gutters class="px-5 py-1" align="center" justify="center">
            <v-col cols="12" lg="3" class="px-5 py-1" align="left" justify="center">{{ $t('Lương cơ bản (mức mới)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.SALARY_L2) }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('PC Trách nhiệm (mức mới)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.RESPON_ALLOW_L2) }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('PC Quản lý (mức mới)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.MANAGEMENT_ALLOW_L2) }}</span>
            </v-col>
        </v-row>

        <v-row no-gutters class="px-5 py-1" align="center" justify="center">
            <v-col cols="12" lg="3" class="px-5 py-1" align="left" justify="center">{{ $t('PC Chuyên môn (mức cũ)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.CHUYEN_MON_L1) }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('PC Độc hại (mức cũ)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.TOXIC_ALLOW_L1) }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ '' }}</span>
            </v-col>
        </v-row>

        <v-row no-gutters class="px-5 py-1" align="center" justify="center">
            <v-col cols="12" lg="3" class="px-5 py-1" align="left" justify="center">{{ $t('PC Chuyên môn (mức mới)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.CHUYEN_MON_L2) }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('PC Độc hại (mức mới)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.TOXIC_ALLOW_L2) }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ '' }}</span>
            </v-col>
        </v-row>

        <v-row no-gutters class="px-1 py-1" align="left" justify="center">
            <v-col cols="12" lg="12" class="px-1 py-1" justify="center" style="background-color: rgb(241, 241, 137); font-weight: bold;">
                    {{ $t('Thông tin giờ công và tăng ca trong tháng') }}
            </v-col>
        </v-row>

        <v-row no-gutters class="px-5 py-1" align="center" justify="center">
            <v-col cols="12" lg="3" class="px-5 py-1" align="left" justify="center">{{ $t('Số giờ công (mức cũ)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.TOTAL_WT_L1) }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('Số giờ vắng có hưởng lương (mức cũ)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.TOTAL_ABS_L1) }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('Số giờ tăng ca 1.5 (mức cũ)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.OT_L1) }}</span>
            </v-col>
        </v-row>

        <v-row no-gutters class="px-5 py-1" align="center" justify="center">
            <v-col cols="12" lg="3" class="px-5 py-1" align="left" justify="center">{{ $t('Số giờ công (mức mới)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.TOTAL_WT_L2) }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('Số giờ vắng có hưởng lương (mức mới)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.TOTAL_ABS_L2) }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('Số giờ tăng ca 1.5 (mức mới)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.OT_L2) }}</span>
            </v-col>
        </v-row>

        <v-row no-gutters class="px-5 py-1" align="center" justify="center">
            <v-col cols="12" lg="3" class="px-5 py-1" align="left" justify="center">{{ $t('Số giờ tăng ca 2 (mức cũ)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.OST_L1) }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('Số giờ tăng ca 3 (mức cũ)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.OHT_L1) }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('Số giờ làm ca đêm 0.3 (mức cũ)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.NT_L1) }}</span>
            </v-col>
        </v-row>

        <v-row no-gutters class="px-5 py-1" align="center" justify="center">
            <v-col cols="12" lg="3" class="px-5 py-1" align="left" justify="center">{{ $t('Số giờ tăng ca 2 (mức mới)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.OST_L2) }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('Số giờ tăng ca 3 (mức mới)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.OHT_L2) }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('Số giờ làm ca đêm 0.3 (mức mới)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.NT_L2) }}</span>
            </v-col>
        </v-row>
        <v-row no-gutters class="px-5 py-1" align="center" justify="center">
            <v-col cols="12" lg="3" class="px-5 py-1" align="left" justify="center">{{ $t('Số giờ làm ca đêm 0.6 (mức cũ)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.NOT_L1) }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('Số giờ làm ca đêm 0.7 (mức cũ)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.NOST_L1) }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('Số giờ làm ca đêm 0.9 (mức cũ)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.NOHT_L1) }}</span>
            </v-col>
        </v-row>

        <v-row no-gutters class="px-5 py-1" align="center" justify="center">
            <v-col cols="12" lg="3" class="px-5 py-1" align="left" justify="center">{{ $t('Số giờ làm ca đêm 0.6 (mức mới)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.NOT_L2) }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('Số giờ làm ca đêm 0.7 (mức mới)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.NOST_L2) }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('Số giờ làm ca đêm 0.9 (mức mới)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.NOHT_L2) }}</span>
            </v-col>
        </v-row>

        <v-row no-gutters class="px-1 py-1" align="left" justify="center">
            <v-col cols="12" lg="12" class="px-1 py-1" justify="center" style="background-color: rgb(241, 241, 137); font-weight: bold;">
                    {{ $t('Thông tin lương tháng') }}
            </v-col>
        </v-row>
        <v-row no-gutters class="px-1 py-1" align="left" justify="center">
            <v-col cols="12" lg="12" class="px-1 py-1" justify="center" style="font-weight: bold;">
                <v-card-title class="primary-gradient white--text py-0">
                    {{ $t('1. Thu nhập') }}
                </v-card-title>    
            </v-col>
        </v-row>
        <v-row no-gutters class="px-5 py-1" align="center" justify="center">
            <v-col cols="12" lg="3" class="px-5 py-1" align="left" justify="center">{{ $t('Lương giờ công (mức cũ)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.TOTAL_WT_AMT_L1) }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('Lương giờ vắng có hưởng lương (mức cũ)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.TOTAL_ABS_AMT_L1) }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('Lương giờ tăng ca 1.5 (mức cũ)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.OT_AMT_L1) }}</span>
            </v-col>
        </v-row>

        <v-row no-gutters class="px-5 py-1" align="center" justify="center">
            <v-col cols="12" lg="3" class="px-5 py-1" align="left" justify="center">{{ $t('Lương giờ công (mức mới)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.TOTAL_WT_AMT_L2) }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('Lương giờ vắng có hưởng lương (mức mới)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.TOTAL_ABS_AMT_L2) }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('Lương giờ tăng ca 1.5 (mức mới)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.OT_AMT_L2) }}</span>
            </v-col>
        </v-row>

        <v-row no-gutters class="px-5 py-1" align="center" justify="center">
            <v-col cols="12" lg="3" class="px-5 py-1" align="left" justify="center">{{ $t('Lương giờ tăng ca 2 (mức cũ)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.OST_AMT_L1) }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('Lương giờ tăng ca 3 (mức cũ)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.OHT_AMT_L1) }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('Lương giờ làm ca đêm 0.3 (mức cũ)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.NT_AMT_L1) }}</span>
            </v-col>
        </v-row>

        <v-row no-gutters class="px-5 py-1" align="center" justify="center">
            <v-col cols="12" lg="3" class="px-5 py-1" align="left" justify="center">{{ $t('Lương giờ tăng ca 2 (mức mới)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.OST_AMT_L2) }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('Lương giờ tăng ca 3 (mức mới)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.OHT_AMT_L2) }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('Lương giờ làm ca đêm 0.3 (mức mới)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.NT_AMT_L2) }}</span>
            </v-col>
        </v-row>
        <v-row no-gutters class="px-5 py-1" align="center" justify="center">
            <v-col cols="12" lg="3" class="px-5 py-1" align="left" justify="center">{{ $t('Lương giờ làm ca đêm 0.6 (mức cũ)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.NOT_AMT_L1) }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('Lương giờ làm ca đêm 0.7 (mức cũ)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.NST_AMT_L1) }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('Lương giờ làm ca đêm 0.9 (mức cũ)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.NHT_AMT_L1) }}</span>
            </v-col>
        </v-row>

        <v-row no-gutters class="px-5 py-1" align="center" justify="center">
            <v-col cols="12" lg="3" class="px-5 py-1" align="left" justify="center">{{ $t('Lương giờ làm ca đêm 0.6 (mức mới)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.NOT_AMT_L2) }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('Lương giờ làm ca đêm 0.7 (mức mới)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.NST_AMT_L2) }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('Lương giờ làm ca đêm 0.9 (mức mới)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.NHT_AMT_L2) }}</span>
            </v-col>
        </v-row>
        <v-row no-gutters class="px-5 py-1" align="center" justify="center">
            <v-col cols="12" lg="3" class="px-5 py-1" align="left" justify="center">{{ $t('Chuyên cần') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.DILIGENT_ALLOW) }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('PC Xăng') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.GASOLINE_ALLOW) }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('Đi lại + Thưởng') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.TRANSPORT_ALLOW) }}</span>
            </v-col>
        </v-row>
        
        <v-row no-gutters class="px-5 py-1" align="center" justify="center">
            <v-col cols="12" lg="3" class="px-5 py-1" align="left" justify="center">{{ $t('Nhà') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.HOUSE_ALLOW) }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('Điện thoại') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.TEL_ALLOW) }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('Con nhỏ') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.CHILD_ALLOW) }}</span>
            </v-col>
        </v-row>
        <v-row no-gutters class="px-5 py-1" align="center" justify="center">
            <v-col cols="12" lg="3" class="px-5 py-1" align="left" justify="center">{{ $t('Phụ nữ') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.WOMAN_ALLOW) }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('TC an toàn lao động- Labor safety All') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.LABOUR_SAFETY_ALLOW) }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('TC chế độ- Sickness All') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.REG_SICK_ALLOW) }}</span>
            </v-col>
        </v-row>
        <v-row no-gutters class="px-5 py-1" align="center" justify="center">
            <v-col cols="12" lg="3" class="px-5 py-1" align="left" justify="center">{{ $t('Phép năm tồn (Phép năm còn lại)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.ALE_STOP_AMT) }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ '' }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ '' }}</span>
            </v-col>
        </v-row>
        <v-row no-gutters class="px-5 py-1" align="center" justify="center">
            <v-col cols="12" lg="3" class="px-5 py-1" align="left" justify="center">{{ $t('TC thôi việc') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.SEVERANCE_AMT) }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('T.thiếu - Ded-KPI') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.DEDUCT_KPI) }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('Cộng thêm (Trước thuế + Sau thuế)') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.RETURN_AMT) }}</span>
            </v-col>
        </v-row>
        
        <v-row no-gutters class="px-1 py-1" align="left" justify="center">
            <v-col cols="12" lg="12" class="px-1 py-1" justify="center" style="font-weight: bold;">
                <v-card-title class="primary-gradient white--text py-0">
                    <v-row no-gutters class="px-1 py-1">
                        <v-col cols="12" lg="3" class="px-1 py-1">{{ $t('2. Tổng thu nhập') }}</v-col>
                        <v-col cols="12" lg="9" class="px-1 py-1">{{ formatNumber(data.GROSS_AMT) }}</v-col>
                    </v-row>
                </v-card-title>    
            </v-col>
        </v-row>
        <v-row no-gutters class="px-1 py-1" align="left" justify="center">
            <v-col cols="12" lg="12" class="px-1 py-1" justify="center" style="font-weight: bold;">
                <v-card-title class="primary-gradient white--text py-0">
                    <v-row no-gutters class="px-1 py-1">
                        <v-col cols="12" lg="3" class="px-1 py-1">{{ $t('3. Khấu trừ') }}</v-col>
                        <v-col cols="12" lg="9" class="px-1 py-1">{{ formatNumber(data.TOTAL_DEDUCT) }}</v-col>
                    </v-row>
                </v-card-title>    
            </v-col>
        </v-row>
        <v-row no-gutters class="px-5 py-1" align="center" justify="center">
            <v-col cols="12" lg="3" class="px-5 py-1" align="left" justify="center">{{ $t('BHXH-SI') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.SOCIAL_AMT) }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('Đoàn phí - Union Fee') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.UNION_AMT) }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ '' }}</span>
            </v-col>
        </v-row>
       
        <v-row no-gutters class="px-5 py-1" align="center" justify="center">
            <v-col cols="12" lg="3" class="px-5 py-1" align="left" justify="center">{{ $t('BHYT-HI') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.HEALTH_AMT) }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('Thuế TNCN - PIT') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.INCOME_TAX) }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ '' }}</span>
            </v-col>
        </v-row>
        <v-row no-gutters class="px-5 py-1" align="center" justify="center">
            <v-col cols="12" lg="3" class="px-5 py-1" align="left" justify="center">{{ $t('BHTN-UI') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.JOBLESS_AMT) }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('Số người phụ thuộc') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ formatNumber(data.FAMILY_DEPEND) }}</span>
            </v-col>
            <v-col cols="12" lg="3" class="px-1 py-1" align="left" justify="center">{{ $t('') }}</v-col>
            <v-col cols="12" lg="1" class="px-1 py-1" align="center" justify="center">
                <span class="font-weight-bold">{{ '' }}</span>
            </v-col>
        </v-row>
        <v-row no-gutters class="px-1 py-1" align="left" justify="center">
            <v-col cols="12" lg="12" class="px-1 py-1" justify="center" style="font-weight: bold;">
                <v-card-title class="primary-gradient white--text py-0">
                    <v-row no-gutters class="px-1 py-1">
                        <v-col cols="12" lg="3" class="px-1 py-1">{{ $t('4. Thực nhận') }}</v-col>
                        <v-col cols="12" lg="9" class="px-1 py-1" style="color: brown; font-weight: bolder; font-size: 26px;">{{ formatNumber(data.NET_AMT) }}</v-col>
                    </v-row>
                </v-card-title>    
            </v-col>
        </v-row>
        <v-card align="center" justify="center" class="py-3" style="border-top: 3px dashed red;">
            <v-row no-gutters >
                <v-col cols="12" lg="12" style="font-style: italic; ">
                    <span class="px-1 py-1" >
                        {{ $t('Anh/Chị vui lòng kiểm tra lại tiền lương, nếu có thắc mắc hãy liên hệ ngay với P. Nhân sự trong thời gian 7 ngày kể từ ngày nhận lương để được giải quyết. ') }}
                    </span>
                <br/>
                    <span class="px-1 py-1" >
                        {{ $t('Mọi khiếu nại sau thời gian trên sẽ không được chấp nhận!') }}
                    </span>
                </v-col>
            </v-row>
        </v-card>
    </v-container>
</template>


<script>



export default {
    layout: 'default',
    middleware: 'user',

    components: {
        
    },

    data: () => ({
        selectedCompany: null,
        selectedMonth: null,

        data: {},

    }),

    computed:
    {
        user: function () {
            return this.$store.getters["auth/user"];
        },
        limitHeight() { return this.windowHeight - 150 },
        
    }, 

    watch: {
        selectedMonth: function(value) {
            if (value) {
                this.onSearch();
            } 
        },
    },

    async created() {
        this.selectedCompany = this.user.TCO_COMPANY_PK;
    },

    
    methods: {
        initOject() {
            this.params = [
                "WORK_MON", "FACT_NM", "DEPT_NM", "EMP_ID" , "FULL_NM", "JOIN_DT", "POS_NM","ACCOUNT_NO","PIT_NO","SALARY_L1","SALARY_L2","RESPON_ALLOW_L1","RESPON_ALLOW_L2",
                "MANAGEMENT_ALLOW_L1", "MANAGEMENT_ALLOW_L2", "CHUYEN_MON_L1", "CHUYEN_MON_L2","TOXIC_ALLOW_L1","TOXIC_ALLOW_L2", "TOTAL_WT_L1","TOTAL_WT_L2",
                "TOTAL_ABS_L1","TOTAL_ABS_L2","OT_L1","OT_L2","OST_L1","OST_L2","OHT_L1","OHT_L2","NT_L1", "NT_L2","NOT_L1","NOT_L2","NOST_L1","NOST_L2","NOHT_L1","NOHT_L2",
                "TOTAL_WT_AMT_L1","TOTAL_WT_AMT_L2","TOTAL_ABS_AMT_L1","TOTAL_ABS_AMT_L2","OT_AMT_L1","OT_AMT_L2", "OST_AMT_L1","OST_AMT_L2","OHT_AMT_L1","OHT_AMT_L2",
                "NT_AMT_L1","NT_AMT_L2","NOT_AMT_L1","NOT_AMT_L2","NST_AMT_L1","NST_AMT_L2","NHT_AMT_L1","NHT_AMT_L2","DILIGENT_ALLOW","GASOLINE_ALLOW","TRANSPORT_ALLOW",
                "HOUSE_ALLOW","TEL_ALLOW","CHILD_ALLOW","WOMAN_ALLOW","LABOUR_SAFETY_ALLOW","REG_SICK_ALLOW","ALE_STOP_AMT","SEVERANCE_AMT", "DEDUCT_KPI", "RETURN_AMT", "GROSS_AMT", "SOCIAL_AMT", 
                "HEALTH_AMT", "JOBLESS_AMT", "UNION_AMT", "INCOME_TAX", "FAMILY_DEPEND", "NET_AMT", "TOTAL_DEDUCT"

            ];
            this.data = this._initObject(this.params);
        },

        async onSearch() {
            const dso = {
                type: 'control',
                selpro: 'hr_pro_1031110_payslip_yj',
                para: [this.selectedCompany, this.selectedMonth, this.user.EMP_ID]
            }

            const result = await this._dsoCall(dso, 'select', true);

            if (result) {
                this.data = result;
                console.log("level 1:", this.data.TOTAL_ABS_L1);
            }
        },

        numberToFormat(val) {
            if (val) {
                if (val === 0) {
                    return '-';
                }
                //let num = val.toLocaleString('en-US');
                //let num = new Intl.NumberFormat('en-US').format(val);
                return val.toLocaleString('en-US');
            }
        },

        formatNumber(val) {
            if (val) {
                let num = val.toLocaleString('en-US');
                //console.log(num);
                return num;
            } else {
                return '-';
            }
            
        }
    }
}

</script>

<style scoped>
div.text-right >>> div > div > div > div > input  {
    text-align: right !important;
}
</style>