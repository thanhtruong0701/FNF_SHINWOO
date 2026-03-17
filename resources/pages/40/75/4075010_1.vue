<template>
<v-dialog id="bank-dialog" max-width="900" v-model="dialogIsShow" transition="dialog-top-transition" persistent>
  <v-card>
    <v-card-title class="headline primary-gradient white--text py-2">
      <span>{{ $t("popup_get_item_from_wi") }}</span>
      <v-spacer></v-spacer>
      <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
    </v-card-title>
    <v-container fluid class="pa-2" v-resize="onResize">
      <v-row dense>
        <BaseGridView column-resizing-mode="widget" ref="grdDetail" :height="heightGrdTab1" :header="headerGrdTab1" sel_procedure="LG_SEL_4075010_07_1" :filter_paras="[txtWIPK]" upd_procedure="" :update_paras="['PK']" selectionmode="multiplerows" :autocheckbox='false' @cellDblClick="onDblClickCell" />
      </v-row>
    </v-container>
  </v-card>
</v-dialog>
</template>

<script>
export default {
	layout: "default",
	middleware: "user",
	props: {
		txtWIPK: {
			type: Number,
			default: null,
		},
	},
  data: () => ({
		headerGrdTab1:[],
    dialogIsShow: false,
  }),
  watch: {
    dialogIsShow(val) {
      if (!val) {
				this.$refs.grdDetail.Clear()
      }else{
				setTimeout(() => {
					this.$refs.grdDetail.loadData()
				}, 1000);
			}
    },
  },
	computed: {
		user() {
			return this.$store.getters["auth/user"];
		},
		heightGrdTab1() {
			if (this.windowHeight <= 768) {
				return this.windowHeight * 0.38;
			} else {
				return this.windowHeight * 0.4;
			}
		},
	},
	created() {
		this.initHeader();
	},
  methods: {
		onDblClickCell(){
			let data = this.$refs.grdDetail.getSelectedRows()
			if(data){
				if(data.length>0){
					this.$emit("callBackData",data[0])
					this.dialogIsShow = false
					this.$refs.grdDetail.Clear()
				}
			}
		},

    initHeader() {
      this.headerGrdTab1 = [
        { dataField: "PK", caption: this.$t("pk"), width: 120, allowEditing: false, }, 
        { dataField: "REVISION_NO", caption: this.$t("revision_no"), width: 120, allowEditing: false, }, 
        { dataField: "MODEL", caption: this.$t("model"), width: 120, allowEditing: false, }, 
        { dataField: "REASON", caption: this.$t("reason"), width: 120, allowEditing: false, }, 
        { dataField: "APPLY_FROM_DT", caption: this.$t("apply_from_dt"), width: 120, allowEditing: false, dataType: "date"}, 
        { dataField: "APPLY_TO_DT", caption: this.$t("apply_to_dt"), width: 120, allowEditing: false, dataType: "date"}, 
        { dataField: "ACTIVE_YN", caption: this.$t("active_yn"), width: 120, allowEditing: false, dataType: "checkbox"}, 
      ]
    },
  },

}
</script>

<style>

</style>
