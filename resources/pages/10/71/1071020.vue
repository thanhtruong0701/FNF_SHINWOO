<template>
    <v-container fluid class="px-0 pt-0 font-weight-bold fill-height">
        <v-row no-gutters class="h-100">
            <v-col cols="12" lg="7" class="h-100">
                <v-card outlined class="h-100 mx-1 my-1 px-1">
                    <v-row no-gutters>
                        <v-col cols="12" lg="6">
                            <HROrg colspan="3" :lstData="orgList" v-model="selectedOrg" @orgchanged="orgchanged" class="px-1 py-1"></HROrg>
                        </v-col>
                        <v-col cols="12" lg="6">
                           <BaseSelect :outlined="true" item-value="PK" item-text="TEXT" :label="$t('workgroup')" :lstData="wgList" v-model="selectedWg" class="px-1 py-1"> </BaseSelect>
                        </v-col>
                    </v-row>

                    <v-row no-gutters>
                        <v-col cols="12" lg="6">
                            <BaseInput :outlined="true" :clearable="false" :label="$t('name_id')" v-model="searchText" @keyPressEnter="onSearch" class="px-1 py-1"></BaseInput>
                        </v-col>
                        <v-col cols="12" lg="6">
                            <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('status')" :lstData="statusList" v-model="selectedStatus" class="px-1 py-1"> </BaseSelect>          
                        </v-col>
                    </v-row>

                    <v-row no-gutters>
                        <v-col cols="12" lg="6">
                            <v-row no-gutters>
                                <v-col cols="12" lg="6">
                                    <BaseDatePicker null v-model="selectedJoinDateFrom" outlined  :label="$t('join_from')" class="px-1 py-1" ></BaseDatePicker>
                                </v-col>
                                <v-col cols="12" lg="6">
                                    <BaseDatePicker null v-model="selectedJoinDateTo" outlined  :label="$t('join_to')" class="px-1 py-1" ></BaseDatePicker>
                                </v-col>
                            </v-row>
                        </v-col>
                        <v-col cols="12" lg="6">
                            <v-row no-gutters>
                                <v-col cols="12" lg="6">
                                    <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('face_yn')" :lstData="ynList" v-model="selectedFaceYN" class="px-1 py-1"> </BaseSelect>          
                                </v-col>
                                <v-col cols="12" lg="6">
                                    <GwFlexBox justify="space-between" :noWrap="true">
                                        <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('finger_yn')" :lstData="ynList" v-model="selectedFingerYN" class="px-1 py-1"> </BaseSelect>          
                                        <BaseButton icon_type="search" btn_type="default" :btn_text="$t('search')" @onclick="onSearch" />
                                    </GwFlexBox>
                                </v-col>
                            </v-row>
                        </v-col>
                    </v-row>

                    <v-row no-gutters>
                        <span class="indigo--text mx-1 my-1"><b>{{$t('employee')}}</b></span>
                        <v-spacer></v-spacer>
                        <BaseButton icon_type="setting" btn_type="default" :btn_text="$t('terminal_command')" @onclick="onOpenCommandMultiUser" />
                    </v-row>

                    <BaseGridView :headertype="1" ref='idGrid' 
                        :height="limitHeight" :label-right="$t('double_click_to_view_detail')"
                        :header="header" @cellDblClick="cellDblClick"
                    ></BaseGridView>
                </v-card>
            </v-col>

            <v-col cols="12" lg="5" class="h-100">
                <v-card outlined class="h-100 mx-1 my-1 px-1">
                    <GwFlexBox justify="space-between" :noWrap="true" class="px-1 py-1">
                        <span class="indigo--text"><b>{{$t('user_info')}}</b></span>
                        <v-spacer></v-spacer>
                        <BaseButton icon_type="setting" btn_type="default" :btn_text="$t('terminal_command')"  @onclick="onOpenCommand" />
                        <v-spacer></v-spacer>
                        <BaseButton icon_type="save" btn_type="default" :btn_text="$t('save')"  @onclick="onProcessConfirm('SAVE', onSaveUser) "/>
                    </GwFlexBox>
                    
                    <v-row no-gutters>
                        <v-col cols="12" lg="4">
                            <v-row no-gutters justify="space-between">
                                <BasePhoto v-model="data.PHOTO_PK" ref="photo" readonly :view_origin="false" 
                                    :width="110" :height="140"
                                ></BasePhoto>
                            </v-row>
                        </v-col>
                        <v-col cols="12" lg="8" align="center">
                            <v-row no-gutters>
                                <v-col cols="12" lg="6">
                                    <BaseInput outlined  :clearable="false"  dense hide-details  :label="$t('emp_id')" v-model="data.EMP_ID" disabled class="mx-1 my-1"></BaseInput>
                                </v-col>
                                <v-col cols="12" lg="6">
                                    <BaseInput outlined  :clearable="false"  dense hide-details  :label="$t('user_id')" v-model="data.USER_ID" disabled class="mx-1 my-1"></BaseInput>
                                </v-col>
                            </v-row>

                            <v-row no-gutters>
                                <v-col cols="12" lg="12">
                                    <BaseInput outlined  :clearable="false"  dense hide-details  :label="$t('full_name')" v-model="data.FULL_NAME" disabled class="mx-1 my-1"></BaseInput>
                                </v-col>
                            </v-row>

                            <v-row no-gutters>
                                <v-col cols="12" lg="6">
                                    <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('terminal_admin_yn')" :lstData="ynOption" v-model="data.ADMIN_YN" class="px-1 py-1"> </BaseSelect>
                                </v-col>
                                <v-col cols="12" lg="6">
                                    <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('authentication_method')" :lstData="authenticationMethodList" v-model="data.TYPE" class="px-1 py-1"> </BaseSelect>
                                </v-col>
                            </v-row>

                        </v-col>
                    </v-row>

                    
                    

                    <v-row no-gutters>
                        <span class="indigo--text mx-1 my-1"><b>{{$t('card_info')}}</b></span>
                        <v-spacer></v-spacer>
                    </v-row>

                    <v-row no-gutters>
                        <v-col cols="12" lg="12">
                            <BaseInput outlined  :clearable="false"  dense hide-details  :label="$t('card_id')" v-model="data.CARD_ID"  class="mx-1 my-1"></BaseInput>                        
                        </v-col>
                    </v-row>

                    <v-divider class="my-1"></v-divider>

                    <v-row no-gutters>
                        <span class="indigo--text mx-1 my-1"><b>{{$t('face_info')}}</b></span>
                    </v-row>

                    <v-row no-gutters>
                        <v-col cols="12" lg="6" justify="space-between">
                            
                            <v-row no-gutters justify="center">
                                <v-col cols="12" lg="6">
                                    <v-row no-gutters justify="center">
                                        <BaseButton icon_type="popup" btn_type="default" :btn_text="$t('uploaded_face')" @onclick="onOpenPopupFace" />
                                    </v-row>
                                    <BasePhoto v-model="data.USER_PHOTO_PK" ref="userPhoto" :view_origin="false" class="mx-1 my-1"
                                        :width="110" :height="140"
                                        :master_table_pk="data.PK"
                                        :procedure="'tmc_upd_1071020_upload_face'"
                                    ></BasePhoto>
                                </v-col>
                                <v-col cols="12" lg="6">
                                    <v-row no-gutters justify="center">
                                        <span class="mx-1 my-1"><b>{{$t('terminal_avatar')}}</b></span>
                                    </v-row>
                                    <BasePhoto ref="userAvatar" :view_origin="false" class="mx-1 my-1"
                                        :width="110" :height="140" readonly
                                    ></BasePhoto>
                                </v-col>
                            </v-row>
                            
                            
                        </v-col>
                        <v-col cols="12" lg="6">
                            <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('walk_through_data_yn')" :lstData="ynOption" v-model="data.WALKTHROUGH_DATA_YN" class="px-1 py-1" disabled> </BaseSelect>

                            <GwFlexBox justify="space-between" :noWrap="false">
                                <span class="indigo--text mx-1 my-1"><b>{{$t('data_send_to_terminal')}}</b></span>

                                <v-radio-group v-model="data.FACE_SEND_TYPE" class="py-0 my-0" hide-details>
                                    <v-radio :label="$t('no_data')" :value="0" color="blue" class="mx-1 my-1"></v-radio>
                                    <v-radio :label="$t('employee_image')" :value="3" color="blue" class="mx-1 my-1"></v-radio>
                                    <v-radio :label="$t('face_picture')" :value="1" color="blue" class="mx-1 my-1"></v-radio>
                                    <v-radio :label="$t('walkthrough_data')" :value="2" color="blue" class="mx-1 my-1"></v-radio>
                                </v-radio-group>
                            </GwFlexBox>
                        </v-col>
                    </v-row>

                    <v-divider class="my-1"></v-divider>

                    <v-row no-gutters>
                        <span class="indigo--text mx-1 my-1"><b>{{$t('finger_info')}}</b></span>
                        <v-spacer></v-spacer>
                    </v-row>

                    <v-row no-gutters>
                        <v-col cols="12" lg="6">
                            <BaseInput outlined  :clearable="false"  dense hide-details  :label="$t('finger_info')" v-model="data.FINGER_INFO" disabled class="mx-1 my-1"></BaseInput>
                        </v-col>
                        <v-col cols="12" lg="6">
                            <BaseInput outlined  :clearable="false"  dense hide-details  :label="$t('finger_count')" v-model="data.FINGER_COUNT" disabled class="mx-1 my-1"></BaseInput>
                        </v-col>
                    </v-row>

                    <!-- <v-row no-gutters align='center' class="px-1 py-1">
                        <template>
                            <canvas id="canvas"
                                    width="480"
                                    height="300"
                                    ref="canRef"></canvas>
                        </template>
                    </v-row> -->



                </v-card>
            </v-col>
        </v-row>
        <TerminalCommand ref="terminalCommand" :command="command"></TerminalCommand>
        <FaceUploaded ref="faceUploaded" :terminal-user="data" @callback="faceUploadedCallback"></FaceUploaded>
    </v-container>
</template>

<script>
import HROrg from '@/components/part/10/controls/hr_organization.vue';
import myImage from '@/assets/images/terminal/finger_picture_10.gif';
import myImage_on from '@/assets/images/terminal/finger_picture_03.gif';


import TerminalCommand from '@/components/part/10/71/1071020_terminal_command.vue';
import FaceUploaded from '@/components/part/10/71/1071020_face_picture_uploaded.vue';


export default {
    layout: 'default',
    middleware: 'user',

    components: {
        HROrg,
        TerminalCommand,
        FaceUploaded
    },

    data: () => ({
        orgList:[],
        wgList:[],
        statusList:[],
        header:[],
        authenticationMethodList:[],
        cardTypes:["4", "5", "16"],
        fingerTypes:["1", "5", "17"],
        faceTypes:["16", "17"],

        

        selectedCompany:null,
        selectedOrg:null,
        selectedWg:null,
        searchText:null,
        selectedStatus: null,
        selectedJoinDateFrom:null,
        selectedJoinDateTo: null,
        selectedFaceYN:null,
        selectedFingerYN:null,

        command:{
            USER_ID: "",
            USER_LIST: []
        },
        data:{},
        dataPara:[
            '_rowstatus', 'PK', 'THR_EMP_PK', 'EMP_ID', 'FULL_NAME', 'USER_ID', 'ADMIN_YN', 'TYPE'
            , 'CARD_ID', 'USER_PHOTO_PK', 'WALKTHROUGH_DATA_YN', 'FACE_SEND_TYPE', 'FINGER_INFO', 'FINGER_COUNT'
            , 'P_1', 'P_2', 'P_3', 'P_4', 'P_5', 'P_6', 'P_7', 'P_8', 'P_9', 'P_10'
            , 'P_11', 'P_12', 'P_13', 'P_14', 'P_15', 'P_16', 'P_17', 'P_18', 'P_19', 'P_20'
        ],
        canvas:null,
        ctx:null,


        dsoEmployee: {
            type: 'grid',
            selpro: 'tmc_sel_1071020_get_employee'
        },

        dsoUser: {
            type: 'control',
            selpro: 'tmc_sel_1071020_terminal_user',
            updpro: 'tmc_upd_1071020_terminal_user',
        },
    }),

    computed:
    {
        user: function () {
            return this.$store.getters["auth/user"];
        },
        limitHeight() { return this.windowHeight - 300 },
        ynList(){
            return [  
                { CODE: 'ALL', NAME: this.$t('select_all') },
                { CODE: 'Y', NAME: this.$t('yes') },
                { CODE: 'N', NAME: this.$t('no') }
            ]
        },
        ynOption(){
            return [  
                { CODE: 'N', NAME: this.$t('no') },
                { CODE: 'Y', NAME: this.$t('yes') }
            ]
        },
    },

    async created() {
        this.prepareCommonData();
        this.orgList = await this._getOrgByUser(this.user.PK);
    },

    mounted() {
        //this.drawItem(null);
        this.initObject
    },


    watch: {
        selectedCompany(value) {

        },

    },

    methods: {
        initObject(){
            this.data = this._initObject(this.dataPara);
            this.data.PK = null;
            this.data.USER_PHOTO_PK = 0;
            this.data.AVATAR = null;
        },
        async prepareCommonData() {
            this.header = [
                { title: ("organization"),  field: "ORGANIZATION",  type: "", width: 150, fixed:true},
                //{ title: ("wg_nm"),  field: "WG_NM",  type: "", fixed:true},
                { title: ("emp_id"),  field: "EMP_ID",  type: "", fixed:true},
                { title: ("full_name"),  field: "FULL_NAME",  type: "", width: 150, fixed:true},
                { title: ("join_dt"),  field: "JOIN_DT",  type: "date"},
                { title: ("left_dt"),  field: "LEFT_DT",  type: "date"},
                { title: ("user_id"),  field: "USER_ID",  type: ""},
                { title: ("face_yn"),  field: "FACE_YN",  type: "", alignment: "center"},
                { title: ("finger_yn"),  field: "FINGER_YN",  type: "", alignment: "center"},

                { title: ("_"),  field: "THR_EMP_PK",  type: "", visible: false},
                { title: ("_"),  field: "PK",  type: "", visible: false},
            ];
        },


        async orgchanged(org_pk, org){
            if( this.selectedCompany != org["TCO_COMPANY_PK"] ) {
                this.selectedCompany = org["TCO_COMPANY_PK"];

                let listCommonCode = await this._getCommonCode2( ["HR0022"],  this.selectedCompany );

                this.wgList = await this._getWorkGroup(this.selectedCompany);
                this.wgList.unshift({ PK: "ALL", TEXT: this.$t("select_all") });

                this.statusList = [{ CODE:'ALL', NAME:this.$t("select_all") }, ...listCommonCode[0]];

                this.authenticationMethodList = [
                    { CODE: "1", NAME: this.$t("finger") },
                    { CODE: "4", NAME: this.$t("card") },
                    { CODE: "5", NAME: this.$t("card_or_finger") },
                    { CODE: "16", NAME: this.$t("card_or_face") },
                    { CODE: "17", NAME: this.$t("finger_or_face") },
                ];

            }
        },

        cellDblClick(data) {
            this.onGetTerminalUser(data.data.PK)
        },



        onSearch(){
            this.dsoEmployee.para = [this.selectedOrg, this.selectedWg, this.searchText
                                        , this.selectedStatus, this.selectedJoinDateFrom, this.selectedJoinDateTo
                                        , this.selectedFaceYN, this.selectedFingerYN
                                        , null, null, null, null, null, null, null, null, null, null, null, null];
            this.$refs.idGrid.onSearch(this.dsoEmployee);
        },

        async onGetTerminalUser(pk){
            this.data = this._initObject(this.dataPara);
            this.data.PK = pk;
            this.$refs.userAvatar.image = null;

            this.dsoUser.para = [pk];
            const result = await this._dsoCall(this.dsoUser, 'select', false)
            if(result) {
                this.data = result;

                let pictureData = result["PICTURE_DATA"];
                if(pictureData != null) {
                    let buffer = pictureData.data;
                    let base64 = "data:image/png;base64,"+ this._arrayBufferToBase64(buffer);
                    this.$refs.userAvatar.image = base64;
                }
            } 
        },

        async onSaveUser(){
            if(this.data.PK == null) {
                this.showNotification("warning", this.$t("please_select_user"), "");
                return;
            }

            if(!this.onValidateUser()) return;

            if(this.data._rowstatus !=='i' && this.data._rowstatus !=='d'){
                this.data._rowstatus = 'u';
            }

            let savedPhoto = await this.$refs.userPhoto.Save(); 
            if(savedPhoto) {
                this.dsoUser.para = [this.data.PK];
                this.dsoUser.elname = this.dataPara;
                this.dsoUser.data = this.data;
                
                const result = await this._dsoCall(this.dsoUser, 'update', true)
                if(result) {
                    this.data = result;
                }
            }
        },

        onValidateUser(){
            if(this.data.FACE_SEND_TYPE == "1") //picture
            {
                if(this.data.USER_PHOTO_PK == 0 ||this.data.USER_PHOTO_PK == null) {
                    this.showNotification("danger", this.$t("please_upload_face_picture"), "");
                    return false;
                }
            }

            if(this.data.FACE_SEND_TYPE == "2") //walkthrough
            {
                if(this.data.WALKTHROUGH_DATA_YN == "N") {
                    this.showNotification("danger", this.$t("no_walkthrough_data"), "");
                    return false;
                }
            }

            return true;
        },

        onGeneratePopupCommand(data) {
            if(!Array.isArray(data))  {
                this.command.USER_ID = data.USER_ID;
                this.command.TCO_COMPANY_PK = this.selectedCompany;
                this.command.USER_LIST = [
                    { 
                        PK: data.PK,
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
                            PK: q.PK,
                            USER_ID: q.USER_ID,
                            EMP_ID: q.EMP_ID,
                            FULL_NAME: q.FULL_NAME
                        }
                    );
                })
            }
        },

        onOpenCommand(){
            if(this.data.PK == null) {
                this.showNotification("warning", this.$t("please_select_user"), "");
                return;
            }
            
            this.onGeneratePopupCommand(this.data);
            this.$refs.terminalCommand.dialogIsShow = true;
        },

        onOpenCommandMultiUser(){
            let users = this.$refs.idGrid.onSelectedData(false);
            if(users == undefined || users == null) {
                this.showNotification("warning", this.$t("please_select_user"), '');
                return null;
            }

            this.onGeneratePopupCommand(users);
            this.$refs.terminalCommand.dialogIsShow = true;
        },

        onOpenPopupFace(){
            if(this.data.PK == null) {
                this.showNotification("warning", this.$t("please_select_user"), "");
                return;
            }
            
            this.$refs.faceUploaded.dialogIsShow = true;
        },

        faceUploadedCallback(selectedPicture){
            if(this.data) {
                if(this.data.USER_PHOTO_PK != selectedPicture) {
                    this.data.USER_PHOTO_PK = selectedPicture;
                }
            }
        },


        /*drawItem(info) {

            const self = this;
            this.canvas = this.$refs.canRef;
            this.ctx = this.canvas.getContext('2d');
            //xóa canvas cũ
            self.ctx.clearRect(0, 0, 500, 500);

            this.img = new Image();
            this.img.src = myImage;
            this.img.onload = function () {
                //draw hand
                self.ctx.drawImage(self.img, 0, 0, 480, 318)
            }
            //vẽ khung viền
            this.ctx.beginPath()
            this.ctx.rect(10, 30, 460, 260)
            this.ctx.lineWidth = 1
            this.ctx.strokeStyle = 'blue'
            this.ctx.stroke()


            
            var finger = ["N", "N", "N", "N", "N", "N", "N", "N", "N", "N"];
            if (info) {
                var res = info.split(",");
                res.forEach(function (item) {
                    if (item >= 1 && item <= 10) {
                        finger[item - 1] = item;
                    }
                });
            }

            this.img_check = new Image();
            this.img_check.src = myImage_on;
            this.img_check.onload = function () {

                if (finger[9] == "10") {
                    self.ctx.drawImage(self.img_check, 23, 70, 18, 15);
                }
                if (finger[8] == "9") {
                    self.ctx.drawImage(self.img_check, 76, 42, 18, 15);
                }
                if (finger[7] == "8") {
                    self.ctx.drawImage(self.img_check, 138, 40, 18, 15);
                }
                if (finger[6] == "7") {
                    self.ctx.drawImage(self.img_check, 188, 83, 18, 15);
                }
                if (finger[5] == "6") {
                    self.ctx.drawImage(self.img_check, 193, 180, 18, 15);
                }

                if (finger[0] == "1") {
                    self.ctx.drawImage(self.img_check, 273, 180, 18, 15);
                }
                if (finger[1] == "2") {
                    self.ctx.drawImage(self.img_check, 278, 83, 18, 15);
                }
                if (finger[2] == "3") {
                    self.ctx.drawImage(self.img_check, 328, 40, 18, 15);
                }
                if (finger[3] == "4") {
                    self.ctx.drawImage(self.img_check, 390, 42, 18, 15);
                }
                if (finger[4] == "5") {
                    self.ctx.drawImage(self.img_check, 444, 70, 18, 15);
                }
            }
        },*/
    }
}
</script>