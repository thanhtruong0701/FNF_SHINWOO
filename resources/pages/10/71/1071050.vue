<template>
    <v-container fluid class="px-0 pt-0 font-weight-bold fill-height">
        <v-row no-gutters align="center">
            <v-col cols="3">
                <BaseSelect :outlined="true" item-value="PK" item-text="TEXT" :label="$t('company')" :lstData="companyList" v-model="selectedCompany" class="px-1 py-1"> </BaseSelect>
            </v-col>
            <v-col cols="12" lg="3">
                <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('branch')" :lstData="branchList" v-model="selectedBranch" class="px-1 py-1"> </BaseSelect>
            </v-col>
            <v-col cols="12" lg="3">
                <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('access_group')" :lstData="accessGroupDisplayList" v-model="selectedAccessGroup" class="px-1 py-1"> </BaseSelect>
            </v-col>
            <v-col cols="12" lg="3">
                <v-row no-gutters>
                    <v-spacer></v-spacer>
                    <BaseButton icon_type="search" btn_type="default" :btn_text="$t('search')" @onclick="onSearch" />
                </v-row>
            </v-col>
        </v-row>

        <v-row no-gutters>
            <v-col cols="12" lg="3">
                <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('terminal')" :lstData="terminalDisplayList" v-model="selectedTerminal" class="px-1 py-1"> </BaseSelect>
            </v-col>
            <v-col cols="12" lg="3">
                <v-row no-gutters>
                    <v-col cols="12" lg="6">
                        <BaseDatePicker :clearable="false" default v-model="selectedFromDate" outlined  :label="$t('from_date')" class="px-1 py-1" ></BaseDatePicker>
                    </v-col>
                    <v-col cols="12" lg="6">
                        <BaseDatePicker :clearable="false" default v-model="selectedToDate" outlined  :label="$t('to_date')" class="px-1 py-1" ></BaseDatePicker>
                    </v-col>
                </v-row>
            </v-col>
            <v-col cols="3">
                <BaseInput :outlined="true" :clearable="false" :label="$t('name_id')" v-model="searchText" @keyPressEnter="onSearch" class="px-1 py-1"></BaseInput>
            </v-col>
            <v-col cols="3">
                <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('show_picture_yn')" :lstData="ynList" v-model="selectedPictureYN" class="px-1 py-1"> </BaseSelect>          
            </v-col>
        </v-row>

        <BaseGridView :headertype="1" ref='idGridAccessLog' 
            :height="limitHeight" :rowsheight="rowsheight"
            :header="headerAccessLog" @cellClick="cellAccessClick"
            :label-right="$t('click_to_view_picture')"
        ></BaseGridView>


        <v-dialog v-model="img_dialog" max-width="600">
            <v-card>
                <v-card-title class="headline primary-gradient white--text py-2 px-2">
                    <span>{{ $t("view_image") }}</span>
                    <v-spacer></v-spacer>
                    <BaseButton :icon_color="'white'" btn_type="icon" icon_type="close_dialog" mdi-icon="mdi-close-thick" :btn_text="$t('close')" @onclick="img_dialog = false"  />
                </v-card-title>
                <v-container fluid>
                    <v-row no-gutters align="center" justify="center">
                        <BasePhoto v-model="img_dialog_pk" ref="photo" readonly :view_origin="true" 
                            :width="240" :height="320" :table_name="'THR_IMAGE_LOG'" 
                        ></BasePhoto>
                    </v-row>
                </v-container>
            </v-card>
        </v-dialog>
    </v-container>
</template>

<script>

export default {
    layout: 'default',
    middleware: 'user',

    components: {
        
    },


    data: () => ({
        companyList:[],
        branchList:[],
        accessGroupList:[],
        accessGroupDisplayList:[],
        terminalList:[],
        terminalDisplayList:[],

        headerAccessLog:[],
        rowsheight:32,
        img_dialog: false,
        img_dialog_pk: null,



        selectedCompany: null,
        selectedBranch: null,
        selectedAccessGroup: null,
        selectedTerminal: null,
        selectedFromDate: null,
        selectedToDate: null,
        searchText: null,
        selectedPictureYN: 'Y',


        dsoAccessLog: {
            type: 'grid',
            selpro: 'tmc_sel_1071050_get_access_log'
        },
    }),

    computed:
    {
        user: function () {
            return this.$store.getters["auth/user"];
        },
        limitHeight() { return this.windowHeight - 200 },
        ynList(){
            return [  
                //{ CODE: 'ALL', NAME: this.$t('select_all') },
                { CODE: 'Y', NAME: this.$t('yes') },
                { CODE: 'N', NAME: this.$t('no') }
            ]
        },

    },

    created() {
        this.prepareCommonData(); 
    },

    mounted() {
        
    },

    watch: {
        selectedCompany(value) {
            this.companyChanged();
        },

        selectedBranch(value) {
            this.branchChanged();
        },

        selectedAccessGroup(value) {
            this.accessGroupChanged();
        },

        selectedPictureYN(value) {
            

            try {
                let control = this.$refs.idGridAccessLog.getControl();
                

                if(value == "ALL" || value =="Y") {
                    control.rowsheight = 80;
                    this.rowsheight = 80;
                    this.$refs.idGridAccessLog.setColumnsHidden(["IMAGE"], false);
                } else {
                    control.rowsheight = 32;
                    this.rowsheight = 32;
                    this.$refs.idGridAccessLog.setColumnsHidden(["IMAGE"], true);
                }

                setTimeout(() => {
                    control.render();
                    this.onSearch();
                }, 100);
            } catch{}
        },
    },

    methods: {
        async prepareCommonData() {
            this.companyList = await this._getCompanyByUser(this.user.PK);

            this.headerAccessLog = [
                { title: ("org_nm"),  field: "ORGANIZATION",  type: "", width: 200},
                { title: ("emp_id"),  field: "EMP_ID",  type: ""},
                { title: ("full_name"),  field: "FULL_NAME",  type: ""},

                { title: ("terminal"),  field: "TER_NAME",  type: "", width: 150},
                { title: ("user_id"),  field: "USER_ID",  type: ""},
                { title: ("date"),  field: "WORK_DT",  type: "date"},
                { title: ("time"),  field: "TIME",  type: "", alignment:"center"},
                { title: ("temperature"),  field: "TEMPERATURE",  type: ""},
                
                { title: "image", field: "IMAGE", editable: false, type: "imageBlob", width: 100, visible: ["ALL", 'Y'].includes(this.selectedPictureYN) },

                { title: ("_"),  field: "PK",  type: "", visible: false},
                { title: ("_"),  field: "THR_IMAGE_LOG_PK",  type: "", visible: false},

            ];
        },

        async companyChanged() {
            let listCommonCode = await this._getCommonCode2( ["HR0217", "HR0216", 'HR0215'],  this.selectedCompany  );
            this.branchList = listCommonCode[0];
            this.branchList.unshift({ CODE:'ALL', NAME:this.$t("select_all") });
            
            this.accessGroupList = listCommonCode[1];
            this.terminalList =  listCommonCode[2];
        },

        branchChanged(){
            this.accessGroupDisplayList = this.accessGroupList.filter(q => this.selectedBranch == 'ALL' || q["VAL5"] == this.selectedBranch );
            this.accessGroupDisplayList.unshift({ CODE:'ALL', NAME:this.$t("select_all") });
        },

        accessGroupChanged(){
            this.terminalDisplayList = this.terminalList.filter(q => this.selectedAccessGroup == 'ALL' || q["VAL5"] == this.selectedAccessGroup );
            this.terminalDisplayList.unshift({ CODE:'ALL', NAME:this.$t("select_all") });
        },


        async onSearch(){
            await this._clearCache("N");
            this.dsoAccessLog.para = [
                this.selectedCompany, this.selectedBranch, this.selectedAccessGroup, this.selectedTerminal, this.selectedFromDate, this.selectedToDate, this.searchText
                , this.selectedPictureYN, null, null, null, null, null, null, null, null, null, null, null, null
            ];

            this.$refs.idGridAccessLog.onSearch(this.dsoAccessLog);
        },

        cellAccessClick(event) {
            let data = event.data;
            this.img_dialog_pk = data.THR_IMAGE_LOG_PK;
            this.img_dialog = true;
        }
        
       
    }
}
</script>