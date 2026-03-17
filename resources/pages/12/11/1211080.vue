<template>
    <v-container fluid class="px-0 pt-0"  v-resize="onResize">
        <v-row align="center" class="px-2">
            <hr-basic-filter :buttons="button1" @onsearch="onSearch"
                :isProcess="isProcessing" @orgchanged="orgchanged"
            ></hr-basic-filter>
        </v-row>

        <v-row class="px-4 py-1" justify="center" align="center" >
            <v-col cols="12" lg="3" class="py-1 px-1">
                <BaseSelect :outlined="true" item-value="PK" item-text="TEXT" :label="$t('workgroup')" :lstData="wgList" v-model="selectedWg"> </BaseSelect>
            </v-col>

            <v-col cols="12" lg="6" class="px-0 py-1">
                <v-row no-gutters >
                    <v-col cols="12" lg="3" class="px-1 ">
                        <BaseDatePicker default v-model="selectedWorkDate" outlined  :label="$t('work_date')"  class="px-0" :clearable="false"></BaseDatePicker>
                    </v-col>
                    <v-col cols="12" lg="9" class="px-1 ">
                        <BaseSelect :outlined="true" item-value="PK" item-text="TEXT" :label="$t('work_shift')" :lstData="wsList" v-model="selectedWs" > </BaseSelect>
                    </v-col>
                </v-row>
            </v-col>

            <v-col cols="12" lg="3" class="py-1 px-1">
                
            </v-col>
        </v-row>

        <BaseGridView ref='idGrid' :headertype="1"
                    :height="limitHeight"
                    :header="header" 
                ></BaseGridView>
    </v-container>  
</template> 

<script>
import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';
import moment from "moment";

export default {
    layout: 'default',
    middleware: 'user',

    components: {
        'hr-basic-filter': HRBasicFilter,
    },

    data: () => ({
        selectedCompany: null, 
        selectedWg: null,
        selectedWs:null,
        selectedWorkDate: null,
        
        button1:['search'],
        wgList: [],
        wsList: [],
        orgList:[],
        header:[],

        dso: {
            type: 'grid',
            selpro: 'hr_sel_1211080_time',
        },
    }),

    computed: {
        user: function () {
            return this.$store.getters["auth/user"];
        },
        limitHeight() {
            return this.windowHeight -180
        },

    },

    created() {
        this.prepareCommonData()
    },


    methods: {
        async prepareCommonData() {
            this.orgList = await this._getOrgByUser(this.user.PK);
        },

        async orgchanged(org_pk, org) {
            if (this.selectedCompany != org["TCO_COMPANY_PK"]) {
                this.selectedCompany = org["TCO_COMPANY_PK"];

                this.wgList = await this._getWorkGroup(this.selectedCompany);
                this.wsList = await this._getWorkShift(this.selectedCompany);

                this.wgList.unshift({ PK: "ALL", TEXT: this.$t("select_all") });
                this.wsList.unshift({ PK: "ALL", TEXT: this.$t("select_all") });

                this.selectedWg = 'ALL';
                this.selectedWs = 'ALL';

                this.header = [
                    { title: ("org_nm"), field: "ORG_NM", editable: false, type: "", fixed: true },
                    { title: ("workgroup_nm"), field: "WORKGROUP_NM", editable: false, type: "", fixed: true },
                    { title: ("emp_id"), field: "EMP_ID", editable: false, type: "", fixed: true },
                    { title: ("full_name"), field: "FULL_NAME", editable: false, type: "" , fixed: true},
                    { title: ("shift"), field: "SHIFT", editable: true, type: "", width: 50 },
                    { title: ("work_dt"), field: "WORK_DT", editable: false, type: "date"},
                    { title: ("time_1"), field: "TIME_1", editable: false, type: "", width: 150 },
                    { title: ("time_2"), field: "TIME_2", editable: false, type: "", width: 150},
                    { title: ("time_3"), field: "TIME_3", editable: false, type: "", width: 150},
                    { title: ("time_4"), field: "TIME_4", editable: false, type: "", width: 150},
                    { title: ("time_5"), field: "TIME_5", editable: false, type: "", width: 150},
                    { title: ("time_6"), field: "TIME_6", editable: false, type: "", width: 150},
                    { title: ("time_7"), field: "TIME_7", editable: false, type: "", width: 150},
                    { title: ("time_8"), field: "TIME_8", editable: false, type: "", width: 150},
                    { title: ("time_9"), field: "TIME_9", editable: false, type: "", width: 150},
                    { title: ("time_10"), field: "TIME_10", editable: false, type: "", width: 150},
                    { title: ("time_11"), field: "TIME_11", editable: false, type: "", width: 150},
                    { title: ("time_12"), field: "TIME_12", editable: false, type: "", width: 150},
                    { title: ("time_13"), field: "TIME_13", editable: false, type: "", width: 150},
                    { title: ("time_14"), field: "TIME_14", editable: false, type: "", width: 150},
                    { title: ("time_15"), field: "TIME_15", editable: false, type: "", width: 150},
                    { title: ("time_16"), field: "TIME_16", editable: false, type: "", width: 150},
                    { title: ("time_17"), field: "TIME_17", editable: false, type: "", width: 150},
                    { title: ("time_18"), field: "TIME_18", editable: false, type: "", width: 150},
                    { title: ("time_19"), field: "TIME_19", editable: false, type: "", width: 150},
                    { title: ("time_20"), field: "TIME_20", editable: false, type: "", width: 150},
                ];
            }
        },

        async onSearch(p_search) {
          let pa = [...p_search, this.selectedWg, this.selectedWorkDate, this.selectedWs];
          
          this.dso.para = pa;
          this.$refs.idGrid.onSearch(this.dso);
        },
    }

}
</script>
