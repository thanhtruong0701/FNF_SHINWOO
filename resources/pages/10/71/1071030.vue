<template>
    <v-container fluid class="px-0 pt-0 font-weight-bold fill-height">
        <v-row no-gutters class="h-100">
            <v-col cols="12" :lg="search_yn ? 4 : 0" v-show="search_yn" class="h-100">
                <v-card outlined class="h-100 mx-1 my-1 px-1">
                    <v-row no-gutters>
                        <v-col cols="12">
                            <BaseSelect :outlined="true" item-value="PK" item-text="TEXT" :label="$t('company')" :lstData="companyList" v-model="selectedCompany" class="px-1 py-1"> </BaseSelect>
                        </v-col>
                    </v-row>
                    <v-row no-gutters>
                        <v-col cols="12" lg="6">
                            <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('branch')" :lstData="branchList" v-model="selectedBranch" class="px-1 py-1"> </BaseSelect>
                        </v-col>
                        <v-col cols="12" lg="6">
                            <GwFlexBox justify="space-between" :noWrap="true">
                                <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('access_group')" :lstData="accessGroupDisplayList" v-model="selectedAccessGroup" class="px-1 py-1"> </BaseSelect>
                                <BaseButton icon_type="search" btn_type="icon" :btn_text="$t('search')" @onclick="onSearch" />
                            </GwFlexBox>
                        </v-col>
                    </v-row>

                    <v-row no-gutters>
                        <span class="indigo--text mx-1 my-1"><b>{{$t('terminals')}}</b></span>
                    </v-row>

                    <BaseGridView :headertype="1" ref='idGridTerminal' 
                        :height="limitHeight" :rowsheight="25" :columnsheight="25"
                        :header="headerTerminal"
                    ></BaseGridView>

                </v-card>
            </v-col>
            <v-col cols="12" :lg="search_yn ? 8 : 12" class="h-100">
                <v-card outlined class="h-100 mx-1 my-1 px-1">
                    <v-row no-gutters>
                        <GwFlexBox  :noWrap="true">
                            <BaseButton btn_type="icon" icon_type="hide_search_panel" :btn_text="$t('hide_search_panel')" v-if="search_yn" mdi-icon="mdi-backburger" @onclick="search_yn=!search_yn" />
                            <BaseButton btn_type="icon" icon_type="show_search_panel" :btn_text="$t('show_search_panel')"   v-else mdi-icon="mdi-forwardburger" @onclick="search_yn=!search_yn" />

                            <span class="indigo--text mx-1 my-1"><b>{{$t('access_log')}}</b></span>
                        </GwFlexBox>
                    </v-row>
                    <v-row no-gutters align="center">
                        <v-col cols="12" lg="3">
                            <BaseSelect :outlined="true" item-value="TER_ID" item-text="TER_NAME" :label="$t('terminal')" :lstData="terminalList" v-model="selectedTerminal" class="px-1 py-1"> </BaseSelect>
                        </v-col>
                        <v-col cols="12" lg="3">
                            <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('command')" :lstData="commandList" v-model="selectedCommand" class="px-1 py-1"> </BaseSelect>
                        </v-col>
                        <v-col cols="12" lg="3">
                            <v-row no-gutters>
                                <v-col cols="12" lg="6">
                                    <BaseDatePicker :clearable="false" default v-model="selectedFromDate" outlined  :label="$t('from_date')" class="px-1 py-1" 
                                        :readonly="selectedCommand!='7'"
                                    ></BaseDatePicker>
                                </v-col>
                                <v-col cols="12" lg="6">
                                    <BaseDatePicker :clearable="false" default v-model="selectedToDate" outlined  :label="$t('to_date')" class="px-1 py-1" 
                                        :readonly="selectedCommand!='7'"
                                    ></BaseDatePicker>
                                </v-col>
                            </v-row>
                        </v-col>
                        <v-col cols="12" lg="3">
                            <v-row no-gutters>
                                <v-spacer></v-spacer>
                                <BaseButton icon_type="process" btn_type="default" :btn_text="$t('get_log')" @onclick="onProcessConfirm('GET_LOG', onGetLog)"  />
                            </v-row>
                        </v-col>
                    </v-row>


                    <v-row no-gutters>
                        <v-col cols="12" lg="6">
                            <v-row no-gutters>
                                <span class="indigo--text mx-1 my-1"><b>{{$t('commands')}}</b></span>
                                <v-spacer></v-spacer>
                                
                            </v-row>
                        </v-col>
                        <v-col cols="12" lg="6">
                            <v-row no-gutters justify="end">
                                <span class="red--text mx-1 my-1" v-if="requestKey"><b>{{$t('request_key')}}: {{requestKey}}</b></span>
                                <v-spacer></v-spacer>
                                <v-progress-circular color="red darken-2" indeterminate rounded :width="5" v-if="commandExecutingStatus == ExecutingStatus.PROCESSING"></v-progress-circular>
                                <span class="red--text mx-1 my-1"><b>{{   $t(commandExecutingStatus)}}</b></span>
                            </v-row>
                        </v-col>
                    </v-row>

                    <BaseGridView :headertype="1" ref='idGridTerminalCommand' 
                        :height="200" :rowsheight="25" :columnsheight="25"
                        :header="headerCommand" :label-right="$t('double_click_to_view_detail')"
                         @cellDblClick="cellCommandDblClick"
                    ></BaseGridView>



                    <v-row no-gutters>
                        <span class="indigo--text mx-1 my-1"><b>{{$t('command_access_log')}}</b></span>
                        <v-spacer></v-spacer>
                    </v-row>

                    <BaseGridView :headertype="1" ref='idGridAccessLog' 
                        :height="limitHeightAccessLog" :rowsheight="80" :columnsheight="25"
                        :header="headerAccessLog" @cellClick="cellAccessClick"
                    ></BaseGridView>
                    
                </v-card>
            </v-col>
        </v-row>

        <v-dialog v-model="img_dialog" max-width="600">
            <v-card>
                <v-card-title class="headline primary-gradient white--text py-2 px-2">
                    <span>{{ $t("view_image") }}</span>
                    <v-spacer></v-spacer>
                    <BaseButton :icon_color="'white'" btn_type="icon" icon_type="close_dialog" mdi-icon="mdi-close-thick" :btn_text="$t('close')" @onclick="img_dialog = false"  />
                </v-card-title>
                <v-container fluid>
                    <v-row no-gutters align="center" justify="center">
                        <img :src="img_dialog_url" height="400" />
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
        commandList:[],

        headerTerminal:[],
        headerCommand:[],
        headerAccessLog:[],

        selectedCompany: null,
        selectedBranch: null,
        selectedAccessGroup: null,
        selectedTerminal:null,
        selectedCommand:null,
        selectedFromDate:null,
        selectedToDate:null,

        requestKey: null,
        search_yn:true,

        dsoTerminal: {
            type: 'grid',
            selpro: 'tmc_sel_1071030_get_terminal'
        },

        dsoGenerateCommand:{
            type: 'process',
          	updpro: 'tmc_pro_1071020_pu_gen_command',
        },

        dsoTerminalCommandExecuting: {
            type: 'grid',
            selpro: 'tmc_sel_1071020_pu_exe_command'
        },

        dsoAccessLog: {
            type: 'grid',
            selpro: 'tmc_sel_1071030_get_access_log'
        },

        interval: null,
        intervalCommand: null,

        commandExecutingStatus: "",
        commandExecute:"",
        ExecutingStatus:{
            DEFAULT:"",
            PROCESSING: "processing",
            COMPLETED: "completed"
        },

        img_dialog: false,
        img_dialog_url: "",
    }),

    computed:
    {
        user: function () {
            return this.$store.getters["auth/user"];
        },
        limitHeight() { return this.windowHeight - 250 },
        limitHeightAccessLog() { return this.windowHeight - 468  },

    },

    created() {
        this.prepareCommonData();        
    },

    mounted() {
        
    },

    beforeDestroy() {
        this.onClearInterval(this.interval);
        this.onClearInterval(this.intervalCommand);
    },

    watch: {
        selectedCompany(value) {
            this.companyChanged();
        },

        selectedBranch(value) {
            this.branchChanged();
        },

        search_yn(value) {
            try {
                let control = this.$refs.idGridAccessLog.getControl();
                let control2 = this.$refs.idGridTerminalCommand.getControl();
                control.render();
                control2.render();
            } catch{}
        },
    },

    methods: {
       
        
        async prepareCommonData() {
            this.companyList = await this._getCompanyByUser(this.user.PK);
            this.commandList = [
                { CODE: '7', NAME: this.$t('get_period_log') },
                { CODE: '9', NAME: this.$t('get_new_log') },
                { CODE: '10', NAME: this.$t('get_old_log') },
                { CODE: '11', NAME: this.$t('get_all_log') },
            ];

            this.headerTerminal = [
                { title: ("id"),  field: "TER_ID",  type: "", width: 50, cellclassname: this.cellClassName},
                { title: ("name"),  field: "TER_NAME",  type: "", cellclassname: this.cellClassName},
                { title: ("ip"),  field: "TER_IP",  type: "", cellclassname: this.cellClassName},
                { title: ("status"),  field: "STATUS",  type: "", cellclassname: this.cellClassName},
                { title: ("last_time_online"),  field: "LAST_TIME_ONLINE",  type: "", cellclassname: this.cellClassName},

                { title: ("_"),  field: "STATUS_CODE",  type: "", visible: false},
            ];

            this.headerCommand = [
                { title: ("command"),  field: "COMMAND_TYPE",  type: "", width: 150, fixed: true},
                { title: ("status"),  field: "STATUS",  type: ""},
                { title: ("description"),  field: "DESCRIPTION",  type: ""},
                { title: ("message"),  field: "STATUS_REMARK",  type: ""},
                { title: ("crt_by"),  field: "CRT_BY",  type: ""},
                { title: ("crt_dt"),  field: "CRT_DT",  type: ""},

                { title: ("completed_dt"),  field: "MOD_DT",  type: ""},

                { title: ("_"),  field: "PK",  type: "", visible: false},
            ];

            this.headerAccessLog = [
                { title: ("terminal"),  field: "TER_NAME",  type: "", width: 150, fixed: true},
                { title: ("user_id"),  field: "USER_ID",  type: ""},
                { title: "image", field: "IMAGE", editable: false, type: "imageBlob", width: 100 },
                { title: ("time"),  field: "CHECK_TIME",  type: "", width: 200},
                { title: ("temperature"),  field: "TEMPERATURE",  type: ""},

                { title: ("emp_id"),  field: "EMP_ID",  type: ""},
                { title: ("full_name"),  field: "FULL_NAME",  type: ""},

            ];

            //this.onSetInterval(this.interval, this.onSearch);
        },

        cellClassName(row, columnfield, value, rowdata) {
            if (rowdata.STATUS_CODE == "1" ) {
                return "cellOn";
            }

            if (rowdata.STATUS_CODE == "0" ) {
                return "cellOff";
            }

            return this.cellClassStatus(rowdata);
        },

        async companyChanged() {
            let listCommonCode = await this._getCommonCode2( ["HR0217", "HR0216"],  this.selectedCompany  );
            this.branchList = listCommonCode[0];
            this.branchList.unshift({ CODE:'ALL', NAME:this.$t("select_all") });
            
            this.accessGroupList = listCommonCode[1];
        },

        async branchChanged(){
            this.accessGroupDisplayList = this.accessGroupList.filter(q => this.selectedBranch == 'ALL' || q["VAL5"] == this.selectedBranch );
            this.accessGroupDisplayList.unshift({ CODE:'ALL', NAME:this.$t("select_all") });

            await this.wait(1000);
            this.onSearch();
        },

        onSetInterval(_interval, _function, _milisecond) {
            _interval = setInterval(() => {
                _function();
            }, _milisecond ? _milisecond : 10000);
                
        },

        onClearInterval(_interval) {
            clearInterval(_interval);
        },

        async onSearch(){
            await this._clearCache("N");
            this.dsoTerminal.para = [this.selectedCompany, this.selectedBranch, this.selectedAccessGroup
                                        , null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null];
            await this.$refs.idGridTerminal.onSearch(this.dsoTerminal);

            let terminals = this.$refs.idGridTerminal.getData();
            if(terminals != null && terminals != undefined) {
                this.terminalList = terminals;
            }
            //terminalList
        },

        onGetLog(){
            if(this.requestKey == null) {
                this.requestKey = new Date().getTime();
            }

            this.onGenerateCommand();
        },

        async onGenerateCommand(){
            if(this.commandExecutingStatus == this.ExecutingStatus.PROCESSING) {
                this.showNotification("warning", this.$t("command_processing_please_wait"), '');
                return null;
            }

            
            try{ this.$refs.idGridTerminalCommand.Clear();} catch{}
            try{ this.$refs.idGridAccessLog.Clear();} catch{}

            this.dsoGenerateCommand.para = [this.selectedCompany, this.selectedCommand, null, this.selectedTerminal, this.requestKey
                , this.selectedFromDate, this.selectedToDate, null, null, null, null, null, null, null, null, null, null, null, null, null
            ];

            const result = await this._dsoCall(this.dsoGenerateCommand, 'process', true);

			if(result) {
                this.onSearchCommandExecuting();
			}
        },

        async onSearchCommandExecuting(){
            this.commandExecutingStatus = this.ExecutingStatus.PROCESSING;
            let isCompleted = false;

            while(!isCompleted) {
                await this._clearCache("N");

                this.dsoTerminalCommandExecuting.para = [this.requestKey];
                await this.$refs.idGridTerminalCommand.onSearch(this.dsoTerminalCommandExecuting);

                let datas = this.$refs.idGridTerminalCommand.getData();
                let completed = datas.filter(q => q["STATUS_CODE"] == "2" ||q["STATUS_CODE"] == "3" ).length;

                if(datas.length == completed) {
                    this.commandExecutingStatus = this.ExecutingStatus.COMPLETED;
                    isCompleted = true;
                }

                await  this.wait(5000);
            }
        },

        async cellCommandDblClick(data) {
            try {
                this.dsoAccessLog.para = [this.selectedCompany, data.data.PK];
                await this.$refs.idGridAccessLog.onSearch(this.dsoAccessLog);
            } catch{}
        }, 

        cellAccessClick(event) {
            if(event.column.datafield == "IMAGE") {
                let data = event.data;
                let img = data.IMAGE;
                let url = img ? this._getImageUrlFromBuffer(img) : "noImage";
                this.img_dialog_url = url;
                this.img_dialog = true;
            }
        }

       
    }
}
</script>
<style>
    .cellOff {
        background-color: #f7543f ;
    }

    .cellOn {
        background-color: #34eb64 ;
    }
</style>