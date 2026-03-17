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

                            <span class="indigo--text mx-1 my-1"><b>{{$t('terminal_users')}}</b></span>
                        </GwFlexBox>
                    </v-row>
                    <v-row no-gutters align="center">
                        <v-col cols="12" lg="3">
                            <BaseSelect :outlined="true" item-value="TER_ID" item-text="TER_NAME" :label="$t('terminal')" :lstData="terminalList" v-model="selectedTerminal" class="px-1 py-1"> </BaseSelect>
                        </v-col>
                        <v-col cols="12" lg="3">
                            <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('command')" :lstData="commandList" v-model="selectedCommand" class="px-1 py-1"> </BaseSelect>
                        </v-col>
                        <v-col cols="12" lg="4">
                            <v-row no-gutters>
                                <BaseInput outlined  :clearable="false"  dense hide-details  :label="$t('click_to_select_user')" v-model="command.USER_ID" class="mx-1 my-1" style="width:85% !important"
                                    readonly :disabled="selectedCommand == '6'" @click="onOpenPopupTerminalUser"
                                ></BaseInput>
                                <BaseButton icon_type="popup" btn_type="icon" :btn_text="$t('click_to_view_users')" @onclick="onOpenPopupUser" 
                                    :disabled="selectedCommand == '6'" 
                                />
                            </v-row>
                        </v-col>
                        <v-col cols="12" lg="2">
                            <v-row no-gutters>
                                <v-spacer></v-spacer>
                                <BaseButton icon_type="process" btn_type="default" :btn_text="$t('process')" @onclick="onProcessConfirm('PROCESS', onProcessCommand)"  />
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
                        :header="headerCommand" 
                    ></BaseGridView>



                    <v-row no-gutters>
                        <GwFlexBox justify="end" :noWrap="true" >
                            <span class="indigo--text mx-1 my-1"><b>{{$t('user_data')}}</b></span>
                            <v-spacer></v-spacer>
                            <GwFlexBox justify="end" :noWrap="true" align="center">
                                <span class="indigo--text mx-1 my-1"> <b>{{$t('update_type')}}:</b></span>

                                <BaseCheckbox v-model="selectedUpdateWalkthrough" true-value="Y" false-value="N" class="my-1" /> <span class="mr-2">{{$t('walkthrough_data')}}</span>
                                <BaseCheckbox v-model="selectedUpdateFinger" true-value="Y" false-value="N" class="my-1" /> <span class="mr-2">{{$t('finger_data')}}</span>
                                <BaseCheckbox v-model="selectedUpdateCard" true-value="Y" false-value="N"  class="my-1"/> <span class="mr-2">{{$t('card_id')}}</span>
                            </GwFlexBox>

                            <BaseButton mdi-icon="mdi-account-sync-outline" btn_type="default" :btn_text="$t('update_user_data')"  @onclick="onProcessConfirm('UPDATE_USER_DATA', onUpdateUserData)"/>
                            <BaseButton mdi-icon="mdi-account-minus-outline" btn_type="default" :btn_text="$t('delete_user_on_terminal')"  @onclick="onProcessConfirm('DELETE_USER_ON_TERMINAL', onDeleteUserOnTerminal)"/>
                        </GwFlexBox>
                    </v-row>

                    <!-- <v-row no-gutters>
                        <GwFlexBox justify="end" :noWrap="true" >
                            <v-spacer></v-spacer>
                            <BaseButton mdi-icon="mdi-account-plus-outline" btn_type="default" :btn_text="$t('send_user_to_other_terminal')"  @onclick="onProcessConfirm('SEND_USER_TO_OTHER_TERMINAL', onSendUserToOtherTerminal)"/>
                        </GwFlexBox>
                    </v-row> -->

                    <BaseGridView :headertype="1" ref='idGridUserData' 
                        :height="limitHeightUserData" :rowsheight="80" :columnsheight="25"
                        :header="headerUserData"  :selectionmode="'checkbox'" :autocheckbox='false'
                    ></BaseGridView>
                    
                </v-card>
            </v-col>
        </v-row>

        <v-dialog id="tmc-command-dialog-user" max-width="600" v-model="dialogIsShowUser" persistent>
            <v-card light :width="600" >
                <v-card-title class="headline primary-gradient white--text py-2 px-2">
                    <span>{{ $t("users") }}</span>
                    <v-spacer></v-spacer>
                    <BaseButton :icon_color="'white'" btn_type="icon" icon_type="close_dialog" mdi-icon="mdi-close-thick" :btn_text="$t('close')" @onclick="dialogIsShowUser = false"  />
                </v-card-title>
                <v-card-text >

                    <BaseGridView :headertype="1" ref='idGridUserSelected' 
                        :height="250" :rowsheight="25" :columnsheight="25"
                        :header="headerUsers" 
                    ></BaseGridView>

                </v-card-text>
            </v-card>
        </v-dialog>


        <v-dialog id="tmc-command-dialog-user" max-width="600" v-model="dialogIsShowTerminalSentTo" persistent>
            <v-card light :width="600" >
                <v-card-title class="headline primary-gradient white--text py-2 px-2">
                    <span>{{ $t("terminal") }}</span>
                    <v-spacer></v-spacer>
                    <BaseButton :icon_color="'white'" btn_type="icon" icon_type="close_dialog" mdi-icon="mdi-close-thick" :btn_text="$t('close')" @onclick="dialogIsShowUser = false"  />
                </v-card-title>
                <v-card-text >
                    <v-row no-gutters class="mx-1 my-1">
                        <BaseSelect :outlined="true" item-value="TER_ID" item-text="TER_NAME" :label="$t('terminal')" :lstData="terminalList_SendTo" v-model="selectedTerminalSendTo" class="px-1 py-1"> </BaseSelect>
                        <BaseButton mdi-icon="mdi-account-plus-outline" btn_type="default" :btn_text="$t('send')"  @onclick="onProcessSendUser"/>
                    </v-row>
                    
                </v-card-text>
            </v-card>
        </v-dialog>


        <TerminalUser ref="terminalUser" @callback="terminalUserCallback"></TerminalUser>
    </v-container>
</template>

<script>
import TerminalUser from '@/components/part/10/71/1071040_terminal_user_dialog.vue';
export default {
    layout: 'default',
    middleware: 'user',

    components: {
        TerminalUser,
    },


    data: () => ({
        dialogIsShowUser:false,
        dialogIsShowTerminalSentTo:false,

        companyList:[],
        branchList:[],
        accessGroupList:[],
        accessGroupDisplayList:[],
        terminalList:[],
        terminalList_SendTo:[],
        commandList:[],

        headerTerminal:[],
        headerCommand:[],
        headerUsers:[],
        headerUserData:[],

        selectedCompany: null,
        selectedBranch: null,
        selectedAccessGroup: null,
        selectedTerminal:null,
        selectedTerminalSendTo:null,
        selectedCommand:null,

        selectedUpdateWalkthrough: 'Y',
        selectedUpdateFinger: 'Y',
        selectedUpdateCard: 'Y',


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

        dsoUpdateUserData:{
            type: 'process',
          	updpro: 'tmc_pro_1071020_pu_user_data',
        },

        dsoUserData: {
            type: 'grid',
            selpro: 'tmc_sel_1071040_sel_user_data'
        },

        command:{
            USER_ID: null,
            USER_LIST: [],
            TCO_COMPANY_PK: null
        },

        commandSendTo:{
            USER_ID: null,
            USER_LIST: [],
            TCO_COMPANY_PK: null,
            USER_DATAS:[],
        },

        commandExecutingStatus: "",
        commandExecute:"",
        ExecutingStatus:{
            DEFAULT:"",
            PROCESSING: "processing",
            COMPLETED: "completed"
        },

    }),

    computed:
    {
        user: function () {
            return this.$store.getters["auth/user"];
        },
        limitHeight() { return this.windowHeight - 250 },
        limitHeightUserData() { return this.windowHeight - 468  },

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

        search_yn(value) {
            try {
                let control = this.$refs.idGridUserData.getControl();
                let control2 = this.$refs.idGridTerminalCommand.getControl();
                control.render();
                control2.render();
            } catch{}
        },

        selectedCommand(value) {
            this.command.USER_ID = "";
            this.command.USER_LIST = [];
        }
    },

    methods: {
       
        
        async prepareCommonData() {
            this.companyList = await this._getCompanyByUser(this.user.PK);
            this.commandList = [
                { CODE: '3', NAME: this.$t('get_user_from_terminal') },
                { CODE: '6', NAME: this.$t('get_all_user_from_terminal') },
                { CODE: '2', NAME: this.$t('delete_user_on_terminal') },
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

            this.headerUsers = [
                { title: ("user_id"),  field: "USER_ID",  type: ""},
                { title: ("emp_id"),  field: "EMP_ID",  type: ""},
                { title: ("full_name"),  field: "FULL_NAME",  type: ""},

                { title: ("_"),  field: "PK",  type: "", visible: false},
            ];

            this.headerUserData = [
                { title: ("ter_id"),  field: "TER_ID",  type: "", fixed:true, width: 50},
                { title: ("user_id"),  field: "USER_ID",  type: "", fixed:true},
                { title: ("user_name"),  field: "USER_NAME",  type: ""},
                { title: "face_picture", field: "IMAGE", editable: false, type: "imageBlob", width: 100 },

                { title: ("walkthrough_data_yn"),  field: "WALKTHROUGH_DATA_YN",  type: "", group1: this.$t('terminal_data')},
                { title: ("walkthrough_type"),  field: "WALKTHROUGH_TYPE",  type: "", group1: this.$t('terminal_data')},
                { title: ("finger_info"),  field: "FINGER_INFO",  type: "", group1: this.$t('terminal_data')},
                { title: ("card_id"),  field: "CARD_ID",  type: "", group1: this.$t('terminal_data')},

                { title: ("walkthrough_data_yn"),  field: "USER_WALKTHROUGH_DATA_YN",  type: "", group1: this.$t('user_data')},
                { title: ("walkthrough_type"),  field: "USER_WALKTHROUGH_TYPE",  type: "", group1: this.$t('user_data')},
                { title: ("finger_info"),  field: "USER_FINGER_INFO",  type: "", group1: this.$t('user_data')},
                { title: ("card_id"),  field: "USER_CARD_ID",  type: "", group1: this.$t('user_data')},

                { title: ("walkthrough_data"),  field: "COMPARE_WALKTHROUGH_DATA_YN",  type: "", group1: this.$t('matched_yn')},
                { title: ("finger_info"),  field: "COMPARE_FINGER_INFO",  type: "", group1: this.$t('matched_yn')},
                { title: ("card_id"),  field: "COMPARE_CARD_ID",  type: "", group1: this.$t('matched_yn')},


                { title: ("_"),  field: "PK",  type: "", visible: false},
                { title: ("_"),  field: "USER_PK",  type: "", visible: false},
                { title: ("_"),  field: "THR_TERMINAL_COMMAND_PK",  type: "", visible: false},
            ];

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

        async onOpenPopupUser(){
            this.dialogIsShowUser = true;
            while(this.$refs.idGridUserSelected == undefined) {
                await this.wait(100);
            }
            try {
                this.$refs.idGridUserSelected.setDataSource(this.command.USER_LIST);
            } catch {}
            
        },

        onOpenPopupTerminalUser(){
            this.$refs.terminalUser.dialogIsShow = true;
        },

        terminalUserCallback(data){
            if(!Array.isArray(data))  {
                this.command.USER_ID = data.USER_ID;
                this.command.TCO_COMPANY_PK = this.selectedCompany;
                this.command.USER_LIST = [
                    { 
                        THR_EMP_PK: data.PK,
                        USER_ID: data.USER_ID,
                        EMP_ID: data.EMP_ID,
                        FULL_NAME: data.FULL_NAME
                    }
                ];
            } else {
                this.command.USER_ID = data.map(q => q["USER_ID"]).join(',');
                this.command.TCO_COMPANY_PK = this.selectedCompany;
                this.command.USER_LIST = [];
                data.forEach(q => {
                    this.command.USER_LIST.push(
                        { 
                            THR_EMP_PK: q.PK,
                            USER_ID: q.USER_ID,
                            EMP_ID: q.EMP_ID,
                            FULL_NAME: q.FULL_NAME
                        }
                    );
                })
            }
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

        onProcessCommand(){
            //if(this.requestKey == null) {
                this.requestKey = new Date().getTime();
            //}

            this.onGenerateCommand();
        },

        async onGenerateCommand(){
            if(this.commandExecutingStatus == this.ExecutingStatus.PROCESSING) {
                this.showNotification("warning", this.$t("command_processing_please_wait"), '');
                return null;
            }

            
            try{ this.$refs.idGridTerminalCommand.Clear();} catch{}
            try{ this.$refs.idGridUserData.Clear();} catch{}

            this.dsoGenerateCommand.para = [this.selectedCompany, this.selectedCommand, this.command.USER_ID, this.selectedTerminal, this.requestKey
                , null, null, null, null, null, null, null, null, null, null, null, null, null, null, null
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
                    this.onSearchUserData();
                }

                await  this.wait(5000);
            }
        },

        async cellCommandDblClick(data) {
            // try {
            //     this.dsoUserData.para = [this.selectedCompany, data.data.PK];
            //     await this.$refs.idGridUserData.onSearch(this.dsoUserData);
            // } catch{}
        }, 

        async onSearchUserData() {
            try {
                this.dsoUserData.para = [this.selectedCompany, this.requestKey];
                await this.$refs.idGridUserData.onSearch(this.dsoUserData);
            } catch{}
        }, 

        async onUpdateUserData(){
            let userDatas = this.$refs.idGridUserData.onSelectedData(false);
            if(userDatas == undefined || userDatas == null) {
                this.showNotification("warning", this.$t("please_select_user_data"), '');
                return null;
            }

            userDatas = !Array.isArray(userDatas) ? [userDatas] : userDatas;

            let duplicated = this._findDuplicates(userDatas, ["USER_ID"], true);
            if(duplicated.length > 0) {
                this.showNotification("warning", this.$t("please_select_only_one_row_for_each_user"), '');
                return null;
            }

            if(this.selectedUpdateWalkthrough == "N" && this.selectedUpdateFinger == "N" && this.selectedUpdateCard == "N") {
                this.showNotification("warning", this.$t("please_select_update_type"), '');
                return null;
            }

            let pks = userDatas.map(q => q["PK"]).join(',');

            this.dsoUpdateUserData.para = [pks, this.selectedUpdateWalkthrough, this.selectedUpdateFinger, this.selectedUpdateCard
                , null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null
            ];

            const result = await this._dsoCall(this.dsoUpdateUserData, 'process', true);

            this.onSearchUserData();
        },

        async onDeleteUserOnTerminal(){
            if(this.commandExecutingStatus == this.ExecutingStatus.PROCESSING) {
                this.showNotification("warning", this.$t("command_processing_please_wait"), '');
                return null;
            }

            let userDatas = this.$refs.idGridUserData.onSelectedData(false);
            if(userDatas == undefined || userDatas == null) {
                this.showNotification("warning", this.$t("please_select_user_data"), '');
                return null;
            }
            userDatas = !Array.isArray(userDatas) ? [userDatas] : userDatas;

            let pks = userDatas.map(q => q["USER_ID"]).join(',');
            let terminalId = userDatas[0]["TER_ID"];
            this.command.USER_ID = pks;


            this.dsoGenerateCommand.para = [this.selectedCompany, 2, this.command.USER_ID, terminalId, this.requestKey
                , null, null, null, null, null, null, null, null, null, null, null, null, null, null, null
            ];

            const result = await this._dsoCall(this.dsoGenerateCommand, 'process', true);

			if(result) {
                this.onSearchCommandExecuting();
			}
        },

        async onSendUserToOtherTerminal(){
            

            if(this.commandExecutingStatus == this.ExecutingStatus.PROCESSING) {
                this.showNotification("warning", this.$t("command_processing_please_wait"), '');
                return null;
            }

            let userDatas = this.$refs.idGridUserData.onSelectedData(false);
            if(userDatas == undefined || userDatas == null) {
                this.showNotification("warning", this.$t("please_select_user_data"), '');
                return null;
            }

            userDatas = !Array.isArray(userDatas) ? [userDatas] : userDatas;
           

            let terminalId = userDatas[0]["TER_ID"];
            this.terminalList_SendTo = this.terminalList.filter(q => q["TER_ID"] != terminalId);

            this.commandSendTo.USER_ID = userDatas.map(q => q["USER_ID"]).join(',');
            this.commandSendTo.TCO_COMPANY_PK = this.selectedCompany;
            this.commandSendTo.USER_LIST = [];
            this.commandSendTo.USER_DATAS = userDatas;
            userDatas.forEach(q => {
                this.commandSendTo.USER_LIST.push(
                    { 
                        THR_EMP_PK: q.PK,
                        USER_ID: q.USER_ID,
                        EMP_ID: q.EMP_ID,
                        FULL_NAME: q.FULL_NAME
                    }
                );
            });

            this.dialogIsShowTerminalSentTo = true;
        },

        async onProcessSendUser(){
            this.dialogIsShowTerminalSentTo = false;
            let unknowUsers = false;
            let isConfirm = true;
            let userDatas = this.commandSendTo.USER_DATAS;

            unknowUsers = userDatas.some(q => q["USER_PK"] == null || q["USER_PK"] == "");
            isConfirm = !unknowUsers;

            let callback = (action) =>{ isConfirm =  true;};
            await this.onProcessConfirm(null, callback, this.$t('unknow_user_will_be_inserted_do_you_want_to_continue') );

            if(isConfirm) {
                console.log(this.commandSendTo);
            }

        },
       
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