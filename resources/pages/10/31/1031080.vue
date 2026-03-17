<template>
    <v-container fluid class="px-0 pt-0" v-resize="onResize">
        <v-row align="center" justify="center">
            <v-col cols="12" align="center">
                <v-card width="1200" outlined >
                    <v-card-title class="white--text py-1">
                        <v-row no-gutters>
                            <v-col cols="12" lg="6" align="left">
                                <span class="font-weight-bold red--text">{{ user.EMP_ID }} - {{ user.USER_NAME }}</span>
                            </v-col>
                            <v-col cols="12" lg="2" class="px-1"> 
                                <BaseDatePicker default month v-model="selectedMonth" outlined  :label="$t('month')"  class="px-0" :readonly="isInProcessing" :clearable="false"></BaseDatePicker>
                            </v-col>
                            <v-col cols="12" lg="2" class="px-1">
                                <BaseDatePicker v-model="selectedFromDate" outlined  :label="$t('from')"  class="px-0" :readonly="true" :clearable="false"></BaseDatePicker>
                            </v-col>
                            <v-col cols="12" lg="2" class="px-1">
                                <BaseDatePicker v-model="selectedToDate" outlined  :label="$t('to')"  class="px-0" :readonly="true" :clearable="false"></BaseDatePicker>
                            </v-col>
                        </v-row>
                    </v-card-title>
                    <v-card-text>
                        <v-divider class="pb-4"></v-divider>
                        <v-row no-gutters>
                            <v-col cols="12" align="left"> 
                                <span class="font-weight-bold red--text text-decoration-underline">{{ $t('my_report') }}</span>
                            </v-col>
                        </v-row>
                        <v-row no-gutters>
                            <v-col cols="12" class="py-1">
                                <GwRadioGroup colspan="12" row :itemsPerRow="3" :items="reports" itemValue="CODE" itemText="NAME" v-model="selectedReport" />
                            </v-col>
                        </v-row>

                        <v-row no-gutters align="center" justify="center">
                            <v-col cols="12" lg="4"  class="py-1"></v-col>
                            <v-col cols="12" lg="4" align="center" justify="center"  class="py-1">
                                <v-row no-gutters v-show="!isInProcessing">
                                    <BaseButton  btn_type="default" icon_type="excel" :btn_text="$t('print')" @onclick="onPrint" />
                                </v-row>
                                <v-progress-linear  color="red darken-2"  indeterminate  rounded height="26" width="100%" v-show="isInProcessing" ></v-progress-linear>
                            </v-col>
                            <v-col cols="12" lg="4"  class="py-1"></v-col>
                        </v-row>

                    </v-card-text>
                </v-card>
            </v-col>
        </v-row>

    </v-container>
</template>



<script >
import moment from "moment";

export default {
    layout: 'default',
    middleware: 'user',

    components: {},

    data: () => ({
        isInProcessing:false, 
        selectedMonth: moment().format('YYYYMM'),
        selectedFromDate:null,
        selectedToDate: null,

        selectedReport:'11',

        reports:[],
    }),

    created() {
        let reportjs = require("./js/1031080.js");
        if (!!reportjs) {
            Object.assign(this, reportjs.default);
        }
        this.prepareCommonData();
    },

    watch:{
        selectedMonth(value) {
            if(value) {
                this.onGetPeriod();
            }
        },
    },



    computed: {
        user: function()  {
            return this.$store.getters["auth/user"];
        },
        limitHeight() { return this.windowHeight - 150 },
        chartHeight(){ return 400;}
    },



    methods: {
        async prepareCommonData(){
            await this.onGetPeriod();
            this.reports = await this._getReportList('1031080', '', this.user.TCO_COMPANY_PK);
            
            this._reRenderComponent();
            
        },

        async onGetPeriod(){
            const dso = {
              type: 'process',
              updpro: 'hr_sel_1031080_get_period',
              para: [this.selectedMonth, this.user.THR_ABEMP_PK]
            }

            const result = await this._dsoCall(dso, 'process', false)
            if(result) {
              const rtn = result[0];
              this.selectedFromDate = rtn.FROM_DT;
              this.selectedToDate = rtn.TO_DT;

              this._reRenderComponent();
            } 
        },

        async onPrint() {
            this.isInProcessing = true;

            if(this.selectedReport == null) {
                this.showNotification("warning", this.$t("please_select_report"), "", 2000);
                return;
            }

            let reportInfo = this.reports.find(q => q["CODE"] == this.selectedReport);
            await this.print(this, reportInfo);

            this.isInProcessing = false;
        }

    }
} 
</script>
